import { useEffect, useState } from "react"

type TDetailsProps = {
    id: number | null;
}

type TDetailsItem = {
    "id": number,
    "name": string,
    "avatar": string,
    "details": {
        "city": string,
        "company": string,
        "position": string
    }
}

let queryDebounce: NodeJS.Timeout | undefined = undefined;

export const Details = ({ id }: TDetailsProps) => {
    const [detailsItem, setDetailsItem] = useState<TDetailsItem | null>(null)

    useEffect(() => {
        console.log({ id });
        if (!id) {
            return
        }
        clearInterval(queryDebounce);
        setDetailsItem(null);
        queryDebounce = setTimeout(() => {
            fetch(`https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${id}.json`)
                .then(response => response.json())
                .then(data => setDetailsItem(data))
                .catch(error => console.error(error))
        }, 2000);
    }, [id, setDetailsItem]);



    return (<>
        {!detailsItem && <div>Loading... </div>}
        {detailsItem && <div>
            <div className="border border-black">
                <img
                    src={detailsItem?.avatar}
                    alt={detailsItem?.avatar}
                    style={{
                        width: '100%',
                        minHeight: '200px',
                        display: 'block',
                    }} />
            </div>
            <div className="border border-black p-4">Name: {detailsItem?.name}</div>
            <div className="border border-black p-4">City: {detailsItem?.details.city}</div>
            <div className="border border-black p-4">Cpmpany: {detailsItem?.details.company}</div>
            <div className="border border-black p-4">Position: {detailsItem?.details.position}</div>
        </div>}
    </>)
}