function Title(props) {
    return (
        <h1 className={`text-${props.size} font-bold ${props.color}`}>
            {props.children}
        </h1>
    )
}

export default Title