import { useState } from 'react';
import './App.css';

function App() {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const totalFeedback = good + neutral + bad;
  const countPositive = () => {
    const total = totalFeedback();
    return total === 0 ? 0 : Math.round((good / total)%100);
  };
  const feedback = option => {
    if(option === good) setGood(a => a + 1);
    if(option === neutral) setNeutral(a => a + 1);
    if(option === bad) setBad(a => a + 1);
  }
    return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <Section title="please leave feedback">
        <FeedbackOptions
          options={['good', 'neutral', 'bad']}
          onLeaveFeedback={feedback}
        />
      </Section>

      <Section title="statistics">
        {total() === 0 ? (
          <Notification message="there is no feedback" />
        ) : (
          <Statistics
            good={good}
            neutral={neutral}
            bad={bad}
            total={total()}
            positivePercentage={countPositive()}
          />
        )}
      </Section>
    </div>
  );
}

export default App;
