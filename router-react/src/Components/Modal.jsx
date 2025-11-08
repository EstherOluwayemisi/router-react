import { Children } from "react";


const Modal = ({Children, isOpen, setOpen}) => {

    const openModal  =() => {
        setOpen(!isOpen)
    }
    return(
        <div>
            <h1>This is  model</h1>
            <div className="">{Children}
            </div>
            <button onClick={openModal}> Show modal</button>
        </div>
    )
}