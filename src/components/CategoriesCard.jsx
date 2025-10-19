
import { LuBookMarked, LuEye, LuShare2, LuStar } from 'react-icons/lu';

const CategoriesCard = ({categoryNews}) => {

  const {author,title, image_url, details, rating, total_view} = categoryNews;
  const description = details;
  
  const slicedDescription = description.length > 200 
    ? description.slice(0, 200) + "..." 
    : description;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt="Author"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{author.name}</h3>
            <p className="text-sm text-gray-500">{author.published_date}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <button className="hover:text-gray-900">
            <LuBookMarked size={18} />
          </button>
          <button className="hover:text-gray-900">
            <LuShare2 size={18} />
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900 leading-tight">
          {title}
        </h2>
      </div>

      {/* Image */}
      <div className="px-4">
        <img
          src={image_url}
          className="w-full h-48 object-cover rounded"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-sm text-gray-600 mb-3">
          {slicedDescription}
        </p>
        <button className="text-orange-500 font-semibold text-sm hover:text-orange-600">
          Read More...
        </button>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 pb-4">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <LuStar
              key={star}
              className={star <= rating.number ? "text-orange-400 fill-orange-400" : "text-gray-300"}
              size={16}
            />
          ))}
          <span className="ml-2 text-sm font-semibold text-gray-700">{rating.number}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <LuEye size={18} />
          <span className="text-sm font-semibold">{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default CategoriesCard;