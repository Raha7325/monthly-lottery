import CircleItem from '../CircleItem';

const FifteenthLottery = () => {
    const lotteryData = [
        { number: '۳', label: "۱۴۰۴-۱۱-۱۵", isDisabled: true  },
        { number: '۲', label: "۱۴۰۴-۰۹-۱۵", isDisabled: true },
        { number: '۱', label: '.' },
        { number: '۶', label: "۱۴۰۴-۱۰-۱۵", isDisabled: true},
        { number: '۵', label: "۱۴۰۵-۰۲-۱۵", isDisabled: true  },
        { number: '۴', label: "۱۴۰۵-۰۳-۱۵", isDisabled: true },
        { number: '۹', label: "۱۴۰۴-۰۸-۱۵", isDisabled: true  },
        { number: '۸', label: "۱۴۰۵-۱۲-۱۵", isDisabled: true  },
        { number: '۷', label: '.' },
        { number: '۱۰', label: "۱۴۰۵-۰۱-۱۵", isDisabled: true, isCentered: true},
    ]
    return (
        <div className="flex-col mt-[40px] md:mt-0 shadow-md p-4">
            <div className="mb-10 px-3 py-1 rounded-md bg-teal-200 text-center text-teal-400 font-bold">
                صندوق ۱۵ ام <span className="text-xs">(شروع از  ۱۵-۰۷-۱۴۰۴)</span>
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
                            color="teal"
                        />
                    </div>

                ))}
            </div>
        </div>
    );
}
export default FifteenthLottery;
