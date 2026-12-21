import '../index.css'
const Notification = ({ notification }) => {
    if (!notification){
        return null
    }

    return (
        <div className={`notification ${notification.type}`}>
            {notification.message}
        </div>
    )
}

export default Notification