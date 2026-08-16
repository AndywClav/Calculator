import styles from '../../styles/OperatorButtons.module.css';

interface OperatorButtonsProps {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onKeyUp: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
}

export function OperatorButtons({ onClick, onKeyUp }: OperatorButtonsProps) {
    const operators: string[] = ["+", "-", "*", "/", ".", "=", "AC", "DEL"];

    const operatorClass: { [key: string]: string } = {
        "+": "suma",
        "-": "resta",
        "*": "multiplicacion",
        "/": "division",
        ".": "punto",
        "=": "igual",
        "DEL": "del",
        "AC": "ac"
    };

    return (
        <>
            {operators.map((operator) => {
                const classKey: string = operatorClass[operator];

                return (
                    <button
                        key={`operator-${operator}`}
                        datatype='operator'
                        className={`${styles[`button-${classKey}`]} p-3 border-black border rounded-lg active:translate-y-0.5 active:scale-95 transition-transformz cursor-pointer`}
                        onClick={onClick}
                        onKeyUp={onKeyUp}>
                        {operator}
                    </button>
                );
            })}
        </>
    );
}
