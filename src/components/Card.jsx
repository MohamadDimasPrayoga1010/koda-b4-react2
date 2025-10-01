

/**
 * @param {object} props
 * @param {string} props.image - URL pemangilan img dari API
 * @param {string} props.name - URL pemanggilan nama dari API
 * @returns
 */

const Card = ({ image, name }) => {
  return (
    <div className="grid place-items-center gap-6 bg-white rounded-lg shadow-md overflow-hidden">
      <img src={image} alt={name} className="w-full  object-cover" />
      <h3 className="text-lg font-bold text-gray-800">{name}</h3>
    </div>
  );
};

export default Card;
