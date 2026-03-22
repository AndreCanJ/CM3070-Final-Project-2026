import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';

const questions = [
  {
    question: 'What should you do first in the event of a flood warning?',
    options: [
      'Ignore it, it is not important',
      'Stay calm and await instructions',
      'Cook yourself a hot meal to warm up',
    ],
    correct: 1,
  },
  {
    question: 'What is the recommended course of action when in a flood?',
    options: [
      'Help yourself',
      'Help your friend next to you',
      'Help yourself first before helping your friend',
    ],
    correct: 2,
  },
  {
    question: 'What is the safest action if floodwaters rise quickly?',
    options: [
      'Walk through water, its no big deal',
      'Move to higher ground',
      'Drive faster',
    ],
    correct: 1,
  },
  {
    question: 'Why should electrical devices be unplugged during floods?',
    options: [
      'To save electricity',
      'To prevent electrocution',
      'To reduce noise',
    ],
    correct: 1,
  },
];

export default function QuizGame({ navigation, route }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [selected, setSelected] = useState(null);
  const [rewardsClaimed, setRewardsClaimed] = useState(false);

  const points = route?.params?.points || 0;
  const badges = route?.params?.badges || [];
  const progress = route?.params?.progress || {
    checklistCompleted: false,
    alertsRead: 0,
    quizScore: 0,
    resourcesViewed: false,
  };

  const currentQuestion = questions[current];
  const progressPercent = Math.round(((current + 1) / questions.length) * 100);

  const answerQuestion = (index) => {
    if (answered) return;

    setSelected(index);
    setAnswered(true);

    if (index === currentQuestion.correct) {
      setScore((prev) => prev + 1);
      setFeedback('✅ Correct! Well done.');
    } else {
      setFeedback('❌ Incorrect.');
    }
  };

  const nextQuestion = () => {
    if (current + 1 < questions.length) {
      setCurrent((prev) => prev + 1);
      setAnswered(false);
      setFeedback(null);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const retryQuiz = () => {
    setCurrent(0);
    setScore(0);
    setAnswered(false);
    setFinished(false);
    setFeedback(null);
    setSelected(null);
    setRewardsClaimed(false);
  };

  const rewardUser = () => {
    if (rewardsClaimed) {
      navigation.navigate('Home', {
        points,
        badges,
        progress,
      });
      return;
    }

    const finalScore = score;
    const previousBest = progress.quizScore || 0;
    const scoreImprovement = Math.max(finalScore - previousBest, 0);

    let newPoints = points + scoreImprovement * 10;
    let newBadges = [...badges];
    let newProgress = {
      ...progress,
      quizScore: Math.max(previousBest, finalScore),
    };

    if (finalScore === questions.length && !newBadges.includes('Quiz Master')) {
      newBadges.push('Quiz Master');
    }

    if (finalScore >= 2 && !newBadges.includes('Flood Aware')) {
      newBadges.push('Flood Aware');
    }

    setRewardsClaimed(true);

    navigation.navigate('Home', {
      points: newPoints,
      badges: newBadges,
      progress: newProgress,
    });
  };

  const previousBest = progress.quizScore || 0;
  const scoreImprovement = Math.max(score - previousBest, 0);

  if (finished) {
    return (
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.contentBox}>
          <Text style={styles.title}>Quiz Completed</Text>
          <Text style={styles.subtitle}>
            Great effort. Your quiz performance contributes to your achievement progress.
          </Text>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Final Score</Text>
            <Text style={styles.score}>
              {score}/{questions.length}
            </Text>
            <Text style={styles.summaryText}>
              Points earned this attempt: {scoreImprovement * 10}
            </Text>

            <View style={styles.rewardBox}>
              <Text style={styles.rewardTitle}>Possible Badge Rewards</Text>
              <Text style={styles.rewardText}>🏅 Flood Aware — score 2 or more</Text>
              <Text style={styles.rewardText}>🏆 Quiz Master — full score</Text>
              <Text style={styles.rewardText}>⭐ Points only increase when a higher score is achieved</Text>
            </View>
          </View>

          <AnimatedButton style={styles.rewardBtn} onPress={rewardUser}>
            <Text style={styles.btnText}>Claim Rewards</Text>
          </AnimatedButton>

          <AnimatedButton style={styles.retryBtn} onPress={retryQuiz}>
            <Text style={styles.btnText}>Retry Quiz</Text>
          </AnimatedButton>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.contentBox}>
        <Text style={styles.title}>Flood Preparedness Quiz</Text>
        <Text style={styles.subtitle}>
          Give your flood awareness skills a test!
        </Text>

        <View style={styles.progressCard}>
          <Text style={styles.progressLabel}>
            Question {current + 1} of {questions.length}
          </Text>

          <View style={styles.progressBarBackground}>
            <View
              style={[styles.progressBarFill, { width: `${progressPercent}%` }]}
            />
          </View>

          <Text style={styles.progressPercent}>{progressPercent}%</Text>
        </View>

        <View style={styles.questionCard}>
          <Text style={styles.question}>{currentQuestion.question}</Text>

          {currentQuestion.options.map((opt, index) => {
            const isCorrect = index === currentQuestion.correct;
            const isSelected = index === selected;

            let bgColor = '#6C63FF';

            if (answered) {
              if (isCorrect) bgColor = '#2ECC71';
              else if (isSelected) bgColor = '#E74C3C';
            }

            return (
              <AnimatedButton
                key={index}
                style={[styles.option, { backgroundColor: bgColor }]}
                onPress={() => answerQuestion(index)}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </AnimatedButton>
            );
          })}

          {feedback && <Text style={styles.feedback}>{feedback}</Text>}

          {answered && (
            <AnimatedButton style={styles.nextButton} onPress={nextQuestion}>
              <Text style={styles.btnText}>
                {current + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}
              </Text>
            </AnimatedButton>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

function AnimatedButton({ children, onPress, style }) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>
        {children}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F7FB',
    paddingVertical: 30,
    paddingHorizontal: 16,
  },
  contentBox: {
    width: '100%',
    maxWidth: 420,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2D3D',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    color: '#5D6D7E',
    fontSize: 14,
    marginBottom: 20,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2D3D',
    marginBottom: 10,
    textAlign: 'center',
  },
  progressBarBackground: {
    height: 12,
    backgroundColor: '#D6DBDF',
    borderRadius: 8,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6C63FF',
    borderRadius: 8,
  },
  progressPercent: {
    marginTop: 8,
    textAlign: 'right',
    color: '#34495E',
    fontWeight: '600',
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    elevation: 2,
  },
  question: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: 'center',
    color: '#1F2D3D',
    fontWeight: '700',
    lineHeight: 28,
  },
  option: {
    paddingVertical: 15,
    paddingHorizontal: 14,
    marginBottom: 12,
    borderRadius: 12,
  },
  optionText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 15,
  },
  feedback: {
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 6,
    fontWeight: 'bold',
    color: '#1F2D3D',
  },
  nextButton: {
    backgroundColor: '#2ECC71',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 12,
  },
  rewardBtn: {
    backgroundColor: '#6C63FF',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 18,
  },
  retryBtn: {
    backgroundColor: '#324A5F',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 12,
  },
  btnText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
  },
  summaryLabel: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 8,
  },
  score: {
    textAlign: 'center',
    fontSize: 34,
    fontWeight: 'bold',
    color: '#6C63FF',
    marginBottom: 8,
  },
  summaryText: {
    textAlign: 'center',
    color: '#34495E',
    fontWeight: '600',
    marginBottom: 16,
  },
  rewardBox: {
    backgroundColor: '#F4F7FB',
    borderRadius: 12,
    padding: 14,
  },
  rewardTitle: {
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 8,
  },
  rewardText: {
    color: '#4B5563',
    marginBottom: 4,
  },
});