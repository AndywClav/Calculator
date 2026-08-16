import { useState } from 'react'; 
import { NumberButtons, OperatorButtons} from '../buttons/index';
import { Display } from './Display';

export function Calculator() {
    const [operator, setOperator] = useState<Array<string> | null>(null);
    const [result, setResult] = useState<string | null>(null);
    
    // Factory --------------------------------

    function factory(event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLButtonElement>) {
        const key: string = ('key' in event ? event.key : null) || event.currentTarget?.textContent;
        const saveOperator: Array<string> = operator ? [...operator] : [];
        
        if (key) {
            console.log(key);
            saveOperator.push(key);
            setOperator(saveOperator);
        }

        return { saveOperator, key };
    }

    // --------------------------------

    function handleButtonClick(event: React.MouseEvent<HTMLButtonElement>) {
        const { saveOperator, key } = factory(event);

        if (saveOperator.length === 3) {
            console.log('Calculating...');
        }
            
            setResult(key);
            setOperator(null);
    }
    
    function handleKeyUp(event: React.KeyboardEvent<HTMLButtonElement>) {
        const { saveOperator, key } = factory(event);

        if (saveOperator.length === 3) {
            console.log('Calculating...');
        }

            setResult(key);
            setOperator(null);
    }

    return (
        <>
            <div className='m-10'>
                <Display 
                    valueAll={operator} 
                    value={result} />
                <div className='grid gap-2 grid-cols-[repeat(4,minmax(0,4rem))]'>
                    <NumberButtons 
                        onClick={handleButtonClick}
                        onKeyUp={handleKeyUp}/>
                    <OperatorButtons 
                        onClick={handleButtonClick}
                        onKeyUp={handleKeyUp}/>
                </div>
            </div>
        </>
    )
};