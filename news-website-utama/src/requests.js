const key = '22942cc41615436ba92fbbb8f9597f1a' 


const requests = {
    headline: `https://newsapi.org/v2/top-headlines?language=en&apiKey=${key}`,
    news: `https://newsapi.org/v2/top-headlines?language=en&apiKey=${key}&category=general&pageSize=48`,
    business: `https://newsapi.org/v2/top-headlines?apiKey=${key}&category=business&language=en`,
    sports: `https://newsapi.org/v2/top-headlines?apiKey=${key}&category=sports&language=en`,
    tech: `https://newsapi.org/v2/top-headlines?apiKey=${key}&category=technology&language=en`,
    politics: `https://newsapi.org/v2/top-headlines?language=en&apiKey=${key}&category=technology&pageSize=40`
}
export default requests;



