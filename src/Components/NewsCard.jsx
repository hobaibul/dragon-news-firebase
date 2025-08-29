import { FaEye, FaRegBookmark, FaStar } from "react-icons/fa";
import { format } from "date-fns";
import { IoShareSocialSharp } from "react-icons/io5";

const NewsCard = ({ news }) => {
    const {
        title,
        author,
        rating,
        total_view,
        thumbnail_url,
        details,
    } = news;

    return (
        <div className="card bg-base-100 shadow-xl border border-gray-200 mb-10">
            <div className="flex items-center justify-between px-4 pt-4 bg-base-200">
                <div className="flex items-center  gap-3">
                    <img
                        src={author.img}
                        alt={author.name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                        <h2 className="font-semibold text-sm">{author.name}</h2>
                        <p className="text-xs text-gray-500">
                            {format(new Date(author.published_date), "PPP")}
                        </p>
                    </div>
                </div>
                <div className="flex gap-3">
                    {/* Share icon can be added here if needed */}
                    <FaRegBookmark />
                    <IoShareSocialSharp />
                </div>
            </div>

            <div className="card-body pt-2">
                <h2 className="card-title text-lg">{title}</h2>
                <img
                    src={thumbnail_url}
                    alt={title}
                    className="rounded-lg mt-3"
                />
                <p className="text-sm text-gray-600 mt-3">
                    {details.length > 200 ? details.slice(0, 200) + "..." : details}
                </p>
                <a className="text-red-500 text-sm mt-2 font-semibold cursor-pointer hover:underline">
                    Read More
                </a>
            </div>

            <div className="flex items-center justify-between px-4 pb-4">
                <div className="flex items-center gap-2 text-orange-400">
                    {[...Array(5)].map((_, idx) => (
                        <FaStar
                            key={idx}
                            className={idx < rating.number ? "text-orange-400" : "text-gray-300"}
                        />
                    ))}
                    <span className="text-sm font-medium ml-1">{rating.number}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600 text-sm">
                    <FaEye />
                    <span>{total_view}</span>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
