import { useCallback, useEffect, useState } from "react";
import * as NewsService from "../services/NewsService";

export const useNews = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchNews = useCallback(async ()=> { 
        setLoading(true);
        setError(null);
        try {
            const data = await NewsService.fetchNews();
            setNews(data.data);  
        } catch (err) {
            setError(err.message || "Failed to fetch news");
        } finally {
            setLoading(false);
        }
    }, []);

    const createNews = async (newsData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await NewsService.storeNews(newsData);
            setNews(prevNews => [response.data?.data, ...prevNews]);
        } catch (err) {
            setError(err.message || "Failed to create news");
        } finally { 
            setLoading(false);
        }
    }

    const updateNews = async (id, newsData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await NewsService.updateNews(id, newsData);
            setNews(prevNews => prevNews.map(item => item.id === id ? response.data?.data : item));
        } catch (error) {
            setError(error.message || "Failed to update news");
        } finally {
            setLoading(false);
        }
    }

    const deleteNews = async (id) => {
        setLoading(true);
        setError(null);
        try {
            await NewsService.deleteNews(id);
            setNews(prevNews => prevNews.filter(item => item.id !== id));
        }catch (error) {
            setError(error.message || "Failed to delete news");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchNews();
    }, [fetchNews]);
    return { news, loading, error, fetchNews , createNews, updateNews, deleteNews };
}