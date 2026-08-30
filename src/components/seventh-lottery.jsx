import CircleItem from './CircleItem';

const SeventeenthLottery = () => {
    const lotteryData = [
        { number: '۳', label: "۱۴۰۵-۰۲-۰۷", isDisabled: true  },
        { number: '۲', label: "۱۴۰۵-۰۴-۰۷", isDisabled: true },
        { number: '۱', label: '.' },
        { number: '۶', label: '.' },
        { number: '۵', label: "۱۴۰۴-۱۲-۰۷", isDisabled: true  },
        { number: '۴', label: "۱۴۰۵-۰۶-۰۷", isDisabled: true },
        { number: '۹', label: "۱۴۰۴-۱۱-۰۷", isDisabled: true  },
        { number: '۸', label: "۱۴۰۵-۰۳-۰۷", isDisabled: true  },
        { number: '۷', label: "۱۴۰۵-۰۵-۰۷", isDisabled: true },
        { number: '۱۰', label: "۱۴۰۵-۰۱-۰۷", isDisabled: true , isCentered: true },
    ]
    return (
        <div className="flex-col mt-[40px] md:mt-0 shadow-md p-4">
            <div className="mb-10 px-3 py-1 rounded-md bg-amber-200 text-center text-amber-400 font-bold">
                صندوق ۷ ام <span className="text-xs">(شروع از  ۰۷-۱۰-۱۴۰۴)</span>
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
