import CircleItem from './CircleItem';

const SeventeenthLottery = () => {
    const lotteryData = [
        { number: '۳', label: "۱۴۰۵-۹-۱۰", isDisabled: true  },
        { number: '۲', label: '.' },
        { number: '۱', label: '.' },
        { number: '۶', label: '.' },
        { number: '۵', label: '.' },
        { number: '۴', label: '.' },
        { number: '۹', label: '.' },
        { number: '۸', label: '.' },
        { number: '۷', label: '.' },
        { number: '۱۰', label: "۱۴۰۵-۱۰-۱۰", isDisabled: true, isCentered: true },
    ]
    return (
        <div className="flex-col mt-[40px] md:mt-0 shadow-md p-4">
            <div className="mb-10 px-3 py-1 rounded-md bg-amber-200 text-center text-amber-400 font-bold">
                صندوق ۱۰ ام <span className="text-xs">(شروع از  ۱۰-۰۸-۱۴۰۵)</span>
            </div>
            <div className="grid grid-cols-3 gap-x-4 gap-y-5 place-items-center">
                {lotteryData.map((item, index) => (
                    <div key={index}
                        className={`${item.isCentered ? 'col-span-3 flex justify-center' : ''}`}
                    >
                        <CircleItem
                            number={item.number}
                            label={item.label}
                            isDisabled={item.isDisabled}
                            color="amber"
                        />
                    </div>

                ))}
            </div>
        </div>
    );
}
export default SeventeenthLottery;
