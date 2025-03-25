import { toast } from "react-toastify";

const toastMessage = (status, msg) =>{
    if (status == 'error'){
        toast.error(msg)
    }
    else if (status == 'success'){
        toast.success(msg)
    }
    else if (status == 'warning'){
        toast.warning(msg)
    }
}

export default toastMessage