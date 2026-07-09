import { Avatar } from './components/Avatar'
import { SocialLinks } from './components/SocialLinks'
import { profile } from './data/profile'
import './App.css'

function App() {
  return (
    <main className="profile-card">
      <Avatar name={profile.name} />
      <h1>{profile.name}</h1>
      <p className="title">{profile.title}</p>
      <p className="location">{profile.location}</p>
      <p className="bio">{profile.bio}</p>

      <ul className="skills">
        {profile.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <SocialLinks links={profile.links} />
    </main>
  )
}

export default App
