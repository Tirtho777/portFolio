

const Button = ({ text, className = "" }) => {
  return (
    <button
      className={`px-[25px] py-[15px] bg-[#243849] rounded-[10px] text-[#F1F5F9] ${className} hover:bg-[#22C55E] hover:text-[#05130A]`}
    >
      {text}
    </button>
  );
};
 
export default Button; 