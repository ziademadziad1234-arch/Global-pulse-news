// الرابط الجديد للموقع الـ Live
const BASE_URL = 'https://live-global-pulse26.pantheonsite.io/wp-json/wp/v2';

export const fetchArticles = async () => {
  try {
    // السطر ده دلوقتي هيسحب من الموقع الجديد تلقائياً
    const response = await fetch(`${BASE_URL}/posts?per_page=5&_embed`);
    
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
};

// لو عندك توابع تانية بتستخدم BASE_URL هتشتغل لوحدها برضه