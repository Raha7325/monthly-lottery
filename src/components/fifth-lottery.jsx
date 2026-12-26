import CircleItem from "./CircleItem";

const FifthLottery = () => {
  const lotteryData = [
    { number: "۳", label: "۱۴۰۵-۷-۵", isDisabled: true },
    { number: "۲", label: "۱۴۰۵-۵-۵", isDisabled: true },
    { number: "۱", label: "" },
    { number: "۶", label: "۱۴۰۵-۹-۵", isDisabled: true },
    { number: "۵", label: "۱۴۰۵-۸-۵", isDisabled: true },
    { number: "۴", label: "" },
    { number: "۹", label: "۱۴۰۵-۳-۵", isDisabled: true },
    { number: "۸", label: "۱۴۰۵-۶-۵", isDisabled: true },
    { number: "۷", label: "۱۴۰۵-۴-۵", isDisabled: true },
    { number: "۱۰",label: "۱۴۰۵-۱۰-۵", isDisabled: true, isCentered: true },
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
