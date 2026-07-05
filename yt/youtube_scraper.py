import os
import re
import json
import csv
import sys
import time
import random
import requests
from urllib.parse import urlparse, parse_qs
from concurrent.futures import ThreadPoolExecutor, as_completed
import yt_dlp

# Reconfigure console output to UTF-8
sys.stdout.reconfigure(encoding='utf-8')

# Top 100 US Cities to generate US-centric queries
US_CITIES = [
    "New York", "Los Angeles", "Chicago", "Houston", "Phoenix", 
    "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose", 
    "Austin", "Jacksonville", "Fort Worth", "Columbus", "Charlotte", 
    "Indianapolis", "San Francisco", "Seattle", "Denver", "Oklahoma City", 
    "Nashville", "El Paso", "Washington DC", "Las Vegas", "Boston", 
    "Portland", "Louisville", "Memphis", "Detroit", "Baltimore", 
    "Milwaukee", "Albuquerque", "Tucson", "Fresno", "Sacramento", 
    "Mesa", "Kansas City", "Atlanta", "Colorado Springs", "Omaha", 
    "Raleigh", "Virginia Beach", "Miami", "Oakland", "Minneapolis", 
    "Tulsa", "Bakersfield", "Tampa", "Wichita", "Arlington", 
    "Aurora", "New Orleans", "Cleveland", "Anaheim", "Honolulu", 
    "Henderson", "Santa Ana", "Riverside", "Corpus Christi", "Lexington", 
    "Stockton", "St. Paul", "Cincinnati", "St. Petersburg", "Greensboro", 
    "Pittsburgh", "Lincoln", "Durham", "Orlando", "Jersey City", 
    "Anchorage", "Laredo", "Plano", "Chandler", "Buffalo", 
    "Madison", "Lubbock", "Irving", "Reno", "Fort Wayne", 
    "Chula Vista", "Glendale", "Winston-Salem", "Chesapeake", "Scottsdale", 
    "Garland", "Hialeah", "Norfolk", "Fremont", "Boise", 
    "Richmond", "Spokane", "Des Moines", "Tacoma", "Modesto", 
    "Huntsville", "Rochester", "Grand Rapids", "Salt Lake City"
]

# Generate 200 US-centric queries
QUERIES = []
for city in US_CITIES:
    QUERIES.append(f"{city} vlog")
    QUERIES.append(f"{city} lifestyle")

EMAIL_REGEX = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'

def parse_redirect_url(url):
    if not url:
        return ""
    if "youtube.com/redirect" in url:
        parsed = urlparse(url)
        qs = parse_qs(parsed.query)
        if 'q' in qs:
            return qs['q'][0]
    return url

def parse_sub_count(sub_str):
    if not sub_str:
        return 0
    # Clean string
    sub_str = sub_str.lower().replace("subscribers", "").replace("subscriber", "").strip()
    sub_str = sub_str.replace(",", "")
    
    multiplier = 1
    if "k" in sub_str:
        multiplier = 1000
        sub_str = sub_str.replace("k", "")
    elif "m" in sub_str:
        multiplier = 1000000
        sub_str = sub_str.replace("m", "")
    elif "b" in sub_str:
        multiplier = 1000000000
        sub_str = sub_str.replace("b", "")
        
    try:
        val = float(sub_str)
        return int(val * multiplier)
    except ValueError:
        return 0

def extract_emails(text):
    if not text:
        return ""
    emails = re.findall(EMAIL_REGEX, text)
    emails = list(set(emails))
    # Filter out obvious false positives
    emails = [e for e in emails if not e.lower().endswith(('.png', '.jpg', '.jpeg', '.gif'))]
    return ", ".join(emails)

def get_channel_handles_from_query(query, limit=50):
    """Search YouTube for Channels directly and pre-filter by subscriber count."""
    # sp=EgIQAg%253D%253D is the YouTube search filter for channels
    url = f"https://www.youtube.com/results?search_query={query}&sp=EgIQAg%253D%253D"
    ydl_opts = {
        'extract_flat': True,
        'skip_download': True,
        'playlistend': limit,
        'quiet': True,
    }
    
    channels = {}
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        try:
            info = ydl.extract_info(url, download=False)
            entries = info.get('entries', [])
            for entry in entries:
                uploader = entry.get('title') or entry.get('uploader')
                uploader_url = entry.get('url') or entry.get('channel_url') or entry.get('uploader_url')
                sub_count = entry.get('channel_follower_count')
                
                # Pre-filter: subscriber limit directly (100 to 3000)
                if uploader and uploader_url and sub_count is not None:
                    if 100 <= sub_count <= 3000:
                        channels[uploader_url] = (uploader, sub_count)
        except Exception as e:
            # Silence search errors to keep execution smooth
            pass
            
    return channels

def scrape_channel_about(channel_url, channel_name_fallback, pre_filtered_sub_count):
    """Scrape the channel's about section and extract metadata and links."""
    # Append /about if not present
    about_url = channel_url.rstrip("/") + "/about"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9"
    }
    
    try:
        response = requests.get(about_url, headers=headers, timeout=10)
        if response.status_code != 200:
            return None
            
        pattern = r"ytInitialData\s*=\s*({.+?});"
        match = re.search(pattern, response.text)
        if not match:
            pattern = r"ytInitialData\s*=\s*({.+?})\s*</script>"
            match = re.search(pattern, response.text)
            
        if not match:
            return None
            
        data = json.loads(match.group(1))
        
        # Navigate to aboutChannelRenderer
        about_renderer = None
        try:
            about_renderer = data['onResponseReceivedEndpoints'][0]['showEngagementPanelEndpoint']['engagementPanel']['engagementPanelSectionListRenderer']['content']['sectionListRenderer']['contents'][0]['itemSectionRenderer']['contents'][0]['aboutChannelRenderer']
        except (KeyError, IndexError):
            pass
            
        if not about_renderer:
            return None
            
        vm = about_renderer.get('metadata', {}).get('aboutChannelViewModel', {})
        if not vm:
            return None
            
        country = vm.get('country', '')
        sub_count_text = vm.get('subscriberCountText', '')
        sub_count = parse_sub_count(sub_count_text) or pre_filtered_sub_count
        
        description = vm.get('description', '')
        if description is None:
            description = ''
            
        # Country filtering: United States, US, or empty (with negative keyword check for non-US)
        country_lower = country.strip().lower()
        if country_lower not in ['united states', 'us', '']:
            return None
            
        if country_lower == '':
            desc_lower = description.lower()
            non_us_keywords = ['canada', 'uk', 'united kingdom', 'australia', 'london', 'toronto', 'vancouver', 'sydney', 'melbourne', 'india', 'nigeria', 'south africa', 'europe', 'nz', 'new zealand']
            if any(word in desc_lower for word in non_us_keywords):
                return None
        
        # Double check subscriber count limit (100 to 3000)
        is_in_range = 100 <= sub_count <= 3000
        if not is_in_range:
            return None
            
        # Extract metadata
        view_count_text = vm.get('viewCountText', '')
        video_count_text = vm.get('videoCountText', '')
        joined_date = vm.get('joinedDateText', {}).get('content', '')
        
        # Extract emails
        emails = extract_emails(description)
        
        # Extract links
        social_links = {}
        links_list = vm.get('links', [])
        for link_item in links_list:
            link_vm = link_item.get('channelExternalLinkViewModel', {})
            title = link_vm.get('title', {}).get('content', '')
            raw_link_url = link_vm.get('link', {}).get('commandRuns', [{}])[0].get('onTap', {}).get('innertubeCommand', {}).get('commandMetadata', {}).get('webCommandMetadata', {}).get('url')
            clean_url = parse_redirect_url(raw_link_url)
            
            if title and clean_url:
                social_links[title] = clean_url
                
        # Build clean social media fields
        social_str = "; ".join([f"{k}: {v}" for k, v in social_links.items()])
        
        # Separate specific platforms for easy reading in Excel
        instagram = next((v for k, v in social_links.items() if 'instagram' in k.lower() or 'instagram' in v.lower()), "")
        facebook = next((v for k, v in social_links.items() if 'facebook' in k.lower() or 'facebook' in v.lower()), "")
        twitter = next((v for k, v in social_links.items() if 'twitter' in k.lower() or 'x.com' in v.lower() or 'twitter' in v.lower()), "")
        tiktok = next((v for k, v in social_links.items() if 'tiktok' in k.lower() or 'tiktok' in v.lower()), "")
        
        return {
            "Channel Name": channel_name_fallback,
            "Channel URL": channel_url,
            "Subscriber Count": sub_count,
            "Subscriber Count Text": sub_count_text or f"{sub_count} subscribers",
            "Video Count": video_count_text,
            "View Count": view_count_text,
            "Country": country,
            "Joined Date": joined_date,
            "Emails": emails,
            "Instagram": instagram,
            "Facebook": facebook,
            "Twitter/X": twitter,
            "TikTok": tiktok,
            "Other Social Links": social_str,
            "Description": description.replace('\n', ' ').strip()
        }
    except Exception as e:
        return None

def run_scraper(verify_only=False):
    output_file = "youtube_micro_channels.csv"
    
    headers = [
        "Channel Name", "Channel URL", "Subscriber Count", "Subscriber Count Text", 
        "Video Count", "View Count", "Country", "Joined Date", "Emails", 
        "Instagram", "Facebook", "Twitter/X", "TikTok", "Other Social Links", "Description"
    ]
    
    # 1. Search phase to discover channels
    queries_to_run = QUERIES[:3] if verify_only else QUERIES
    limit_per_query = 15 if verify_only else 50
    
    all_channels = {}  # channel_url -> (channel_name, sub_count)
    print(f"=== Starting Channel Discovery (Queries: {len(queries_to_run)}) ===")
    
    # We can run queries concurrently to speed up discovery as well!
    def process_query(q):
        return get_channel_handles_from_query(q, limit=limit_per_query)
        
    with ThreadPoolExecutor(max_workers=5) as search_executor:
        futures = {search_executor.submit(process_query, q): q for q in queries_to_run}
        
        completed_queries = 0
        for future in as_completed(futures):
            q = futures[future]
            completed_queries += 1
            try:
                discovered = future.result()
                all_channels.update(discovered)
                if completed_queries % 10 == 0 or completed_queries == len(queries_to_run):
                    print(f"  Processed {completed_queries}/{len(queries_to_run)} queries. Found {len(all_channels)} US micro-channel candidates...")
            except Exception:
                pass
                
    print(f"\n=== Completed Discovery. Total unique candidates to verify: {len(all_channels)} ===")
    
    # 2. Scrape details in parallel
    results = []
    max_workers = 30
    print(f"=== Scraping Channel Details (Threads: {max_workers}) ===")
    
    with ThreadPoolExecutor(max_workers=max_workers) as executor:
        futures = {
            executor.submit(scrape_channel_about, url, data[0], data[1]): url 
            for url, data in all_channels.items()
        }
        
        completed = 0
        for future in as_completed(futures):
            url = futures[future]
            completed += 1
            if completed % 50 == 0 or completed == len(all_channels):
                print(f"  Processed {completed}/{len(all_channels)} channels...")
                
            try:
                res = future.result()
                if res:
                    results.append(res)
                    print(f"  [MATCH] Found US Channel: {res['Channel Name']} ({res['Subscriber Count Text']})")
            except Exception as e:
                pass
                
    print(f"\n=== Completed Scraping. Found {len(results)} matching US micro-channels. ===")
    
    # 3. Save to CSV
    print(f"=== Saving results to {output_file} ===")
    # Load existing channels if file exists to avoid losing data
    existing_urls = set()
    existing_rows = []
    if os.path.exists(output_file):
        try:
            with open(output_file, mode="r", encoding="utf-8") as f:
                reader = csv.DictReader(f)
                for row in reader:
                    existing_urls.add(row["Channel URL"])
                    existing_rows.append(row)
            print(f"  Loaded {len(existing_rows)} existing channels from {output_file}")
        except Exception:
            pass
            
    # Combine and remove duplicates
    for row in results:
        if row["Channel URL"] not in existing_urls:
            existing_rows.append(row)
            existing_urls.add(row["Channel URL"])
            
    # Sort by subscriber count for clean organization
    try:
        existing_rows.sort(key=lambda x: int(x["Subscriber Count"]))
    except Exception:
        pass
        
    with open(output_file, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=headers)
        writer.writeheader()
        writer.writerows(existing_rows)
        
    print(f"=== Successfully saved {len(existing_rows)} unique channels to {output_file} ===")

if __name__ == "__main__":
    verify = "--verify" in sys.argv
    run_scraper(verify_only=verify)
