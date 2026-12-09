
export default function Array() {
    const array = [1, 2, 3, 4, 5]

    const newArray = [...array, 6]

    return (
        <div>
            {newArray.map(a => <ul>{a}</ul>)}
        </div>
    )
}