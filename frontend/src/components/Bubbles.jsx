
const Bubbles = ({ message }) => {



    return (
        <div className="px-8">
            <div className={`flex flex-col  ${message.sender === 'admin' ? "justify-end" : "justify-start"}`}>
                <div>
                    <p>{message.content}</p>
                    <span className="flex justify-end">{message.senderRole}</span>
                </div>
            </div>
        </div>
    )
}
export default Bubbles;