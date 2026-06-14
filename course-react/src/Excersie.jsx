
function Condition(){
    const num = 4;
    var vara = num > 5 ? vara="mayor" : vara="menor";
    return <h3>{vara}</h3>
}

function sumar(a,b){
    return a+b
}
function Opera() {
    const power = 218;
    return (
    <>
        <h1>My Car</h1>
        <p>It has {power * 1.36}   horsepower</p>
        <p>{sumar(2,3)}</p>
    </> 
)};

function Estilo() {
    const btnStyle = {
        backgroundColor: 'blue',
        color: 'white'
    };

    return (
        <button
        style= {{ backgroundColor: 'red' }}
        className= 'btn-primary'
        onClick= {() => alert('Clicked!')}
        >
        Click me
        </button>
    );
}

function Saludo (props) {
    return <h2>Hi, I'm {props.hola}</h2>;
}

function Paso( {nome} ) {
    return <h1>{nome}</h1>;
}

function Paso1 ({nume= 'Anon'}){
    return <h3>{nume}</h3>
}

function Lista(props) {
    const { name, ...rest } = props;
    return <h1>{name} {rest.age} {rest.city}</h1>;
}

function Excersie(props){
    return (
        <div>
            <Condition></Condition>
            <Opera></Opera>
            <Estilo></Estilo>
            <Saludo hola={props.hola}></Saludo>
            <Paso nome={props.nome}></Paso>
            <Paso1></Paso1>
            <Lista name={props.name} age={props.age} city={props.city}></Lista>
        </div>
    );
}

export default Excersie