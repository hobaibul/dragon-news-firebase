import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../../Components/NewsCard';

const CategoryNews = () => {

    const { id } = useParams();
    const data = useLoaderData();
    //console.log(id,data);

    const [categoryNews, setCategoryNews] = useState([]);

    useEffect(() => {

        if (id == '0') {
            setCategoryNews(data);
            return;
        } else if (id == '1') {
            const filerNews = data.filter((news) => news.others.is_today_pick == true);
            setCategoryNews(filerNews);
        } else {
            const filerNews = data.filter((news) => news.category_id == id);
            setCategoryNews(filerNews);
        }


    }, [data, id]);

    return (
        <div>
            <h1>Total {categoryNews.length} News Found</h1>

            <div className='gird grid-cols-1 gap-5'>
                {categoryNews.map((news) => (
                    <NewsCard key={news.id} news={news} />
                ))}

            </div>
        </div>

    );
};

export default CategoryNews;