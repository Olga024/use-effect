import { MouseEventHandler, useEffect, useState } from "react";

const listUrl = 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json';

type TListItem = {
    id: number,
    name: string,
}

type TListProps = {
    onItemSelect: (id: number) => void;
}

export const List = ({ onItemSelect }: TListProps) => {
    const [list, setList] = useState<TListItem[]>([]);
    const [currentId, setCurrentId] = useState<number | null>(null);
    const handleItemClick: MouseEventHandler<HTMLLIElement> = ({ target }) => {
        // @ts-ignore
        const elID = target.dataset.id;
        onItemSelect(elID);
        setCurrentId(elID)
    }

    useEffect(() => {
        fetch(listUrl)
            .then(response => response.json())
            .then(data => {
                setList(data);
            })
            .catch(console.error);
    }, []);

    return (
        <div>
            <ul>
                {list.map((item) => {
                    const classLIst = ['border', 'border-black', 'p-4'];
                    if (item.id==currentId) {
                        classLIst.push('bg-blue-500');
                    }
                    return <li
                        onClick={handleItemClick}
                        data-id={item.id}
                        key={item.id}
                        className={classLIst.join(' ')}
                    >{item.name}
                    </li>
                })}
            </ul>
        </div>
    );
}