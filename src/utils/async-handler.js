/**
 * asyncHandler use krne ke fayde: 
 * 
 * 1. Har route me try/catch nahi likhna padta.
 * 2. Code chhota aur clean rehta hai.
 * 3. Async errors automatically handle ho jate hain.
 * 4. Project bada hone par code maintain karna aasaan hota hai.
 * 
 *  */





const asyncHandler = (requestHandler) => {
  return(req, res, next) =>{
    Promise
      .resolve(requestHandler(req, res, next))
  } 
};

export {asyncHandler};