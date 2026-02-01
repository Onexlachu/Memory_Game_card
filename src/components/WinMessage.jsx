export const WinMessage  = ({moves}) =>{
    return (
        <div className="win-message">
        <h1>Congratulations!</h1>
        <p> you completed the Games in {moves} moves</p>
        </div>
    )
}