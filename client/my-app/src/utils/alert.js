import Swal from 'sweetalert2/dist/sweetalert2.js'




export const showAlert  = async()=> {
    try {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "you want to delete it",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
          
        })
        return result

    } catch (error) {
        throw new Error(error)
    }
}
export const deletedFlage = () => {
      Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
      });  
}


