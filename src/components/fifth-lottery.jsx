import CircleItem from "./CircleItem";

const FifthLottery = () => {
  const lotteryData = [
    { number: "۳", label: "۱۴۰۵-۰۷-۰۵", isDisabled: true },
    { number: "۲", label: "۱۴۰۵-۰۵-۰۵", isDisabled: true },
    { number: "۱", label: "" },
    { number: "۶", label: "۱۴۰۵-۰۹-۰۵", isDisabled: true },
    { number: "۵", label: "۱۴۰۵-۰۸-۰۵", isDisabled: true },
    { number: "۴", label: "" },
    { number: "۹", label: "۱۴۰۵-۰۳-۰۵", isDisabled: true },
    { number: "۸", label: "۱۴۰۵-۰۶-۰۵", isDisabled: true },
    { number: "۷", label: "۱۴۰۵-۰۴-۰۵", isDisabled: true },
    { number: "۱۰",label: "", isCentered: true },
  ];
  return (
    <div className="flex-col mt-[40px] md:mt-0 shadow-md p-4">
      <div className="mb-10 px-3 py-1 rounded-md bg-cyan-200 text-center text-cyan-400 font-bold">
        صندوق ۵ ام <span className="text-xs">(شروع از ۰۵-۰۲-۱۴۰۵)</span>
      </div>
      <div className="grid grid-cols-3 gap-x-4 gap-y-5 place-items-center">
        {lotteryData.map((item, index) => (
          <div
            key={index}
            className={`${
              item.isCentered ? "col-span-3 flex justify-center" : ""
            }`}
          >
            <CircleItem
              number={item.number}
              label={item.label}
              isDisabled={item.isDisabled}
              color="cyan"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
export default FifthLottery;
