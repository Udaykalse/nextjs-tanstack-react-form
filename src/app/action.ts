"use server"

const submitForm =  async (value:{}) => {
    console.log("Form Submitted : ", value);
    return {success: true, message:"Form Submitted Successfully"}
};

export default submitForm;
