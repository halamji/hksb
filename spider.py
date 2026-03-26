#!/usr/bin/env python3
"""
网站前端代码爬虫脚本
遵守 robots.txt 规则，采用礼貌的爬虫行为
"""

import os
import time
import requests
from urllib.parse import urljoin, urlparse
from pathlib import Path
import logging

# 配置日志
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

class WebScraper:
    def __init__(self, base_url, output_dir='crawled_code'):
        self.base_url = base_url
        self.output_dir = output_dir
        self.visited_urls = set()
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
        
        # 禁止爬取的路径（根据robots.txt）
        self.disallowed_paths = ['/ad', '/static', '/api', '/app']
        
        # 创建输出目录
        os.makedirs(output_dir, exist_ok=True)
        logger.info(f"输出目录: {os.path.abspath(output_dir)}")
    
    def is_allowed_path(self, url):
        """检查URL是否允许爬取（根据robots.txt规则）"""
        parsed = urlparse(url)
        path = parsed.path
        
        for disallowed in self.disallowed_paths:
            if path.startswith(disallowed):
                return False
        return True
    
    def is_same_domain(self, url):
        """检查URL是否属于同一域名"""
        parsed = urlparse(url)
        base_parsed = urlparse(self.base_url)
        return parsed.netloc == base_parsed.netloc
    
    def get_filename_from_url(self, url):
        """从URL生成文件名"""
        parsed = urlparse(url)
        path = parsed.path
        
        if path.endswith('/') or path == '':
            path = path + 'index.html'
        elif not path.endswith(('.html', '.htm', '.css', '.js', '.json', '.xml', '.txt')):
            path = path + '.html'
        
        # 移除开头的/
        if path.startswith('/'):
            path = path[1:]
        
        return path
    
    def save_content(self, url, content):
        """保存内容到本地文件"""
        filename = self.get_filename_from_url(url)
        filepath = os.path.join(self.output_dir, filename)
        
        # 创建父目录
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        
        try:
            with open(filepath, 'wb') as f:
                f.write(content)
            logger.info(f"✓ 已保存: {filepath}")
            return filepath
        except Exception as e:
            logger.error(f"✗ 保存失败 {url}: {e}")
            return None
    
    def extract_links_from_html(self, html_content, base_url):
        """从HTML中提取链接"""
        links = []
        try:
            from html.parser import HTMLParser
            
            class LinkParser(HTMLParser):
                def __init__(self):
                    super().__init__()
                    self.links = []
                
                def handle_starttag(self, tag, attrs):
                    if tag == 'a':
                        for attr, value in attrs:
                            if attr == 'href' and value:
                                self.links.append(value)
                    elif tag in ['link', 'script', 'img', 'source']:
                        for attr, value in attrs:
                            if attr in ['href', 'src'] and value:
                                self.links.append(value)
            
            parser = LinkParser()
            parser.feed(html_content.decode('utf-8', errors='ignore'))
            
            # 转换相对URL为绝对URL
            for link in parser.links:
                if link.startswith('javascript:') or link.startswith('#'):
                    continue
                absolute_url = urljoin(base_url, link)
                links.append(absolute_url)
        
        except Exception as e:
            logger.debug(f"提取链接错误: {e}")
        
        return links
    
    def scrape_url(self, url):
        """爬取单个URL"""
        if url in self.visited_urls:
            return []
        
        if not self.is_same_domain(url) or not self.is_allowed_path(url):
            return []
        
        self.visited_urls.add(url)
        
        try:
            logger.info(f"正在爬取: {url}")
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            
            # 保存内容
            self.save_content(url, response.content)
            
            # 如果是HTML，提取链接
            new_links = []
            if 'text/html' in response.headers.get('Content-Type', ''):
                new_links = self.extract_links_from_html(response.content, url)
            
            # 延迟，礼貌爬虫
            time.sleep(1)
            
            return new_links
        
        except requests.exceptions.RequestException as e:
            logger.error(f"✗ 爬取失败 {url}: {e}")
            return []
    
    def run(self, max_pages=50):
        """开始爬虫"""
        logger.info(f"开始爬虫: {self.base_url}")
        logger.info(f"最大页面数: {max_pages}")
        
        to_visit = [self.base_url]
        page_count = 0
        
        while to_visit and page_count < max_pages:
            url = to_visit.pop(0)
            new_links = self.scrape_url(url)
            
            # 只添加新的、未访问过的链接
            for link in new_links:
                if link not in self.visited_urls and len(to_visit) < max_pages:
                    to_visit.append(link)
            
            page_count += 1
        
        logger.info(f"\n爬虫完成!")
        logger.info(f"总共爬取页面数: {page_count}")
        logger.info(f"保存位置: {os.path.abspath(self.output_dir)}")


if __name__ == '__main__':
    # 配置参数
    BASE_URL = 'http://www.acou.us.org/'
    OUTPUT_DIR = 'crawled_code'
    MAX_PAGES = 50  # 限制页面数量，防止过度爬虫
    
    scraper = WebScraper(BASE_URL, OUTPUT_DIR)
    scraper.run(max_pages=MAX_PAGES)
