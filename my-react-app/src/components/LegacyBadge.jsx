
import React, { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);

    this.state = {
      fullName: props.fullName || 'Krystal Claire Alvarez',
      course: props.course || 'BS Information Technology',
      year: props.year || '2nd Year',
      skill: props.skill || 'Web Development',
      email: props.email || 'krystal@example.com',
      status: props.status || 'Active Student',
    };
  }

  render() {
    const {
      fullName,
      course,
      year,
      skill,
      email,
      status,
    } = this.state;

    return (
      <div className="legacy-badge">
        <h2>Student Profile</h2>
        <h3>{fullName}</h3>
        <p><strong>Course:</strong> {course}</p>
        <p><strong>Year Level:</strong> {year}</p>
        <p><strong>Specialization:</strong> {skill}</p>
        <p><strong>Email:</strong> {email}</p>
        <span>{status}</span>
      </div>
    );
  }
}

export default LegacyBadge;
