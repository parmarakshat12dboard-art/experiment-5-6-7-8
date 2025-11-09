function ClickButton() {
    const handleclick = () => {
        alert("Button Clicked");
    };
    return (
        <div id = "ClickButtonContaineer">
            
            <button id="ClickButton" onClick={handleclick}>Click Me</button>
        </div>
    );
}
export default ClickButton;