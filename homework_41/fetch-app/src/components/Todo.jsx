export const Todo = ({ title, finished, creation_day }) => {
    const classNameBase = "todo";
    
    return (
        <li className={classNameBase}>
            <h2 className={`${classNameBase}__title`}>{title}</h2>
            {finished && <span className={`${classNameBase}__finished`}>Task is finished</span>}
            <p className={`${classNameBase}__creation-day`}>Creation day: {creation_day}</p>
        </li>
    );
};