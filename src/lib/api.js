import { supabase } from './supabase';

export async function getPosts() {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching posts:', error);
        return [];
    }

    // Map database snake_case to camelCase if needed, or update components to match
    // For simplicity, we'll map here to keep components consistent with previous mockData structure
    return data.map(post => ({
        ...post,
        coverImage: post.cover_image, // Map snake_case to camelCase
    }));
}

export async function getPost(id) {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching post:', error);
        return null;
    }

    return {
        ...data,
        coverImage: data.cover_image
    };
}

export async function createPost(postData) {
    const { data, error } = await supabase
        .from('posts')
        .insert([{
            title: postData.title,
            content: postData.content,
            author: postData.author,
            icon: postData.icon,
            cover_image: postData.coverImage,
            tags: postData.tags,
            status: postData.status,
            views: 0
        }])
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function updatePost(id, postData) {
    const { data, error } = await supabase
        .from('posts')
        .update({
            title: postData.title,
            content: postData.content,
            author: postData.author,
            icon: postData.icon,
            cover_image: postData.coverImage,
            tags: postData.tags,
            status: postData.status
        })
        .eq('id', id)
        .select();

    if (error) throw error;
    return data;
}

export async function deletePostApi(id) {
    const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id);

    if (error) throw error;
}

export async function togglePostStatusApi(id, currentStatus) {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published';
    const { error } = await supabase
        .from('posts')
        .update({ status: newStatus })
        .eq('id', id);

    if (error) throw error;
    return newStatus;
}

export async function incrementViewCount(id) {
    const { error } = await supabase.rpc('increment_page_view', { page_id: id });
    if (error) console.error('Error incrementing views:', error);
}
