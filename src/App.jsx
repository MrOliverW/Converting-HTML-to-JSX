import UserProfile from './components/UserProfile';
import './App.css';

function App() {
  return (
    <div id="center">
      <h1>User Profile Test Suite</h1>
      
      {/* --- Normal Test Cases --- */}
      <section>
        <h3>Normal Cases</h3>
        {/* 1. Standard User */}
        <UserProfile 
          name="Jane Doe" 
          email="jane.doe@example.com" 
          photoUrl="https://example.com/user-photo.jpg" 
        />

        {/* 2. Long Name */}
        <UserProfile 
          name="Alexander Maximillian III" 
          email="alex@huge-name.com" 
        />

        {/* 3. External Image */}
        <UserProfile 
          name="Photo Test" 
          email="photo@test.com" 
          photoUrl="https://placehold.co/200" 
        />
      </section>

      <hr />

      {/* --- Edge Cases --- */}
      <section>
        <h3>Edge Cases</h3>
        {/* Missing Photo (will use alt text/fallback) */}
        <UserProfile name="No Photo Pete" email="pete@example.com" />

        {/* Special Characters */}
        <UserProfile name="O'Connor-Smith" email="dev+testing@work.io" />

        {/* Empty Props (checking for crashes) */}
        <UserProfile />
      </section>
    </div>
  );
}

export default App;