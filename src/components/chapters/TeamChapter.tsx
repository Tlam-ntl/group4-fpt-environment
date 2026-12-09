import { TEAM_MEMBERS } from '../../data/researchData';

export function TeamChapter() {
  return (
    <div className="mask">
      <div className="rise chapter-section">
        <span className="chapter-kicker">Members &amp; Roles</span>
        <ul className="member-list">
          {TEAM_MEMBERS.map((member) => (
            <li key={member.id}>
              <span>{member.name}</span>
              <small>{member.role}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
