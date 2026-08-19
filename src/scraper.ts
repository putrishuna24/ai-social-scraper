import { X402Client } from './client';

interface TikTokProfile {
  username: string;
  displayName: string;
  followers: number;
  following: number;
  likes: number;
  bio: string;
  verified: boolean;
}

interface InstagramProfile {
  username: string;
  fullName: string;
  followers: number;
  following: number;
  posts: number;
  bio: string;
  verified: boolean;
}

interface YouTubeChannel {
  id: string;
  title: string;
  subscribers: number;
  videos: number;
  description: string;
}

export class SocialScraper {
  private client: X402Client;

  constructor() {
    this.client = new X402Client();
  }

  get tiktok() {
    return {
      profile: async (username: string): Promise<TikTokProfile> => {
        const res = await this.client.fetch(
          'https://stablesocial.dev/api/tiktok/profile',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username }),
          }
        );
        return res.json();
      },

      videos: async (username: string, limit = 10) => {
        const res = await this.client.fetch(
          `https://stablesocial.dev/api/tiktok/videos?username=${username}&limit=${limit}`
        );
        return res.json();
      },

      trending: async () => {
        const res = await this.client.fetch(
          'https://stablesocial.dev/api/tiktok/trending'
        );
        return res.json();
      },
    };
  }

  get instagram() {
    return {
      profile: async (username: string): Promise<InstagramProfile> => {
        const res = await this.client.fetch(
          'https://stablesocial.dev/api/instagram/profile',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username }),
          }
        );
        return res.json();
      },

      posts: async (username: string, limit = 10) => {
        const res = await this.client.fetch(
          `https://stablesocial.dev/api/instagram/posts?username=${username}&limit=${limit}`
        );
        return res.json();
      },

      stories: async (username: string) => {
        const res = await this.client.fetch(
          `https://stablesocial.dev/api/instagram/stories?username=${username}`
        );
        return res.json();
      },
    };
  }

  get youtube() {
    return {
      channel: async (channelId: string): Promise<YouTubeChannel> => {
        const res = await this.client.fetch(
          'https://stablesocial.dev/api/youtube/channel',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ channelId }),
          }
        );
        return res.json();
      },

      videos: async (channelId: string, limit = 10) => {
        const res = await this.client.fetch(
          `https://stablesocial.dev/api/youtube/videos?channelId=${channelId}&limit=${limit}`
        );
        return res.json();
      },

      search: async (query: string) => {
        const res = await this.client.fetch(
          `https://stablesocial.dev/api/youtube/search?q=${encodeURIComponent(query)}`
        );
        return res.json();
      },
    };
  }
}
