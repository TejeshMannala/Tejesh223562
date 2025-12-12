
import './App.css';

function App() {
  return (
    <div className="App">
     
     <div>
      <form>
        <div>
          <label>First name</label>
           <input type='name' required></input>
        </div>
        <div>
          <label>Last  name</label>
           <input type='name' required></input>
        </div>
        <div>
          <label>Age</label>
           <input type='age' required></input>
        </div>
        <div>
          <label>Gender:</label>
           <input type='radio' id='male' name='gender'value="male"></input>
        </div>
        
        <div>
          <label>Gender:</label>
           <input type='radio' id='female' name='gender'value="female"></input>
        </div>        <div>
          <label>Mobile No</label>
           <input type='tel' required></input>
        </div>
        <div>
          <label>Email ID</label>
           <input type='Email' required></input>
        </div>
         <div>
          <label>Password</label>
           <input type='password' required></input>
        </div>
         
      </form>
     </div>
    </div>
  );
}

export default App;
