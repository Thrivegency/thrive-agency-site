import { supabase } from './supabase';

export interface Video {
  id: string;
  name: string;
  url: string;
  createdAt: string;
  type?: 'youtube' | 'uploaded';
}

export async function uploadVideo(file: File): Promise<{ data: Video | null; error: string | null }> {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = fileName;

    const { error: uploadError } = await supabase.storage
      .from('videos')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      return { data: null, error: uploadError.message };
    }

    const { data: urlData } = supabase.storage
      .from('videos')
      .getPublicUrl(filePath);

    const video: Video = {
      id: filePath,
      name: file.name,
      url: urlData.publicUrl,
      createdAt: new Date().toISOString()
    };

    return { data: video, error: null };
  } catch (err) {
    return { data: null, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}

export async function listVideos(): Promise<{ data: Video[] | null; error: string | null }> {
  try {
    const { data, error } = await supabase.storage
      .from('videos')
      .list('', {
        sortBy: { column: 'created_at', order: 'desc' }
      });

    if (error) {
      return { data: null, error: error.message };
    }

    const videos: Video[] = data.map(file => {
      const { data: urlData } = supabase.storage
        .from('videos')
        .getPublicUrl(file.name);

      return {
        id: file.name,
        name: file.name,
        url: urlData.publicUrl,
        createdAt: file.created_at
      };
    });

    return { data: videos, error: null };
  } catch (err) {
    return { data: null, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}

export async function deleteVideo(fileName: string): Promise<{ error: string | null }> {
  try {
    const { error } = await supabase.storage
      .from('videos')
      .remove([fileName]);

    if (error) {
      return { error: error.message };
    }

    return { error: null };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Unknown error' };
  }
}
