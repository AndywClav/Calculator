import styles from '../../styles/NumberButtons.module.css';

interface OperatorButtonsProps {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onKeyUp: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
}

export function NumberButtons({ onClick, onKeyUp }: OperatorButtonsProps) {
    const numbers: number[] = Array.from({ length: 10 }, (_, i) => i);

    return (
        <>
            {numbers.map((number) => {
                return <button
                    key={`num-${number}`}
                    datatype='number'
                    className={`${styles[`button-${number}`]} p-3 border-black border rounded-lg active:translate-y-0.5 active:scale-95 transition-transform cursor-pointer`}
                    onClick={onClick}
                    onKeyUp={onKeyUp}>
                    {number}
                </button>
            })}
        </>
    );
};