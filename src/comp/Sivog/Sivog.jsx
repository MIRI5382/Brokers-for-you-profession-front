

export const Sivog=()=>{


    return(<>
    <form id="f">
   
      <select id="subject" name="subject">
        <option >Australia</option>
        <option >Canada</option>
        <option >USA</option>
      </select>
       <label>מקצוע</label>
       <br></br>
       <br></br>
      <select id="city" name="city">
        <option >Australia</option>
        <option >Canada</option>
        <option >USA</option>       
      </select>
      <label>עיר</label>
      <br></br>
       <br></br>
        <select id="min" name="min">
        <option >בן</option>
        <option >בת</option>       
      </select> 
       <label>מין</label>
       <button type="submit" class="btn btn-default">חפש</button>
    </form>
    

    </>)
  }
  export default Sivog;