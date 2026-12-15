# From Motor Control to Team Play in Simulated Humanoid Football

- **Video-ID:** `KHMwq9pv7mg`
- **URL:** https://www.youtube.com/watch?v=KHMwq9pv7mg
- **Abschnitt:** 15_Zusatzmaterial
- **Sprache:** en (automatisch (ASR))

## Transkript

**[00:00]** In this project we've trained physically

**[00:02]** simulated humanoids to play a simplified

**[00:05]** version of two v two football,

**[00:07]** in North America also known as soccer.

**[00:11]** To achieve that we use a combination of

**[00:13]** imitation learning, reinforcement

**[00:15]** learning, and population-based training.

**[00:20]** Before training the physically simulated

**[00:22]** humanoids make random movements and do

**[00:25]** not produce competent behavior.

**[00:28]** After training a population of agents

**[00:30]** for three days wall clock time or the

**[00:33]** equivalent of five years of simulated

**[00:35]** matches,

**[00:36]** the agents have learned the basics of

**[00:38]** gameplay, running towards the ball and

**[00:42]** scoring.

**[00:44]** After more training the gameplay is

**[00:46]** increasingly coordinated and features

**[00:49]** longer horizon behaviors that reflect

**[00:51]** anticipation of the consequences of

**[00:53]** actions.

**[01:01]** Our virtual football environment

**[01:03]** consists of humanoid bodies simulated in

**[01:06]** the MuJoCo physics engine.

**[01:09]** The gameplay emerges as the agents that

**[01:11]** control the bodies learn to stand,

**[01:14]** locomote, and dynamically move to

**[01:17]** interact with the ball and the other

**[01:19]** players.

**[01:21]** Gameplay consists of 45 second bouts of

**[01:24]** play from random initial configurations.

**[01:27]** When a team scores a goal each agent on

**[01:30]** that team receives a reward.

**[01:33]** Then the player positions are reset and

**[01:35]** the game continues.

**[01:38]** Note that our environment implements

**[01:40]** simplified football rules.

**[01:42]** There are invisible pitch boundaries

**[01:44]** that keep the ball in the field.

**[01:47]** Also play is not interrupted by

**[01:49]** penalties or set pieces.

**[01:53]** Training of the agents is divided into

**[01:55]** three major phases,

**[01:57]** low-level motor skills, mid-level player

**[02:02]** and high-level goal-oriented team

**[02:04]** coordination.

**[02:06]** The low-level motor skills are achieved

**[02:08]** by imitation of motion capture.

**[02:11]** Mid-level skills are acquired through

**[02:13]** reinforcement learning on drills and

**[02:16]** consolidated into priors for future use.

**[02:20]** Finally, team coordination is learned

**[02:22]** through reinforcement learning in the

**[02:24]** context of 2v2 games between teams drawn

**[02:28]** from a population of agents.

**[02:31]** The agent architecture across stages

**[02:33]** involves first training a low-level

**[02:36]** motor skill controller from the motion

**[02:38]** capture data.

**[02:39]** The learned controller is then

**[02:41]** transferred into the drill training and

**[02:44]** held fixed while training the

**[02:46]** drill-specific expert.

**[02:49]** The resulting experts are distilled into

**[02:51]** priors which are used together with the

**[02:53]** low-level controller to train a

**[02:56]** population of agents in the actual

**[02:58]** football bouts.

**[03:05]** Consistent with the line of prior work

**[03:07]** discussed in the paper, agents acquire

**[03:09]** low-level skills by mimicking movements

**[03:12]** from motion capture data, in this case

**[03:15]** of people playing football.

**[03:20]** We then train experts on each of a set

**[03:23]** of drill tasks.

**[03:25]** These experts reuse the low-level skills

**[03:28]** from the motion capture, but must learn

**[03:31]** to utilize the skills suitably to

**[03:33]** achieve reward in each of the four drill

**[03:36]** tasks.

**[03:37]** Following a moving target, dribbling a

**[03:40]** ball to follow a target,

**[03:42]** kicking a ball to a target,

**[03:45]** and shooting to score a goal.

**[03:49]** After training the agents on 2v2 games,

**[03:52]** we perform an extensive set of analyses

**[03:55]** to gain insight into agent learning,

**[03:57]** behavior, and representations.

**[04:01]** One analysis, shown here visualizes

**[04:04]** which players control different areas of

**[04:07]** the pitch.

**[04:09]** We encourage to read the paper for full

**[04:11]** details.

**[04:12]** The remainder of the video consists of

**[04:14]** highlights of behavior of trained agents

**[04:17]** in the context of 2v2 matches.

**[04:20]** Thanks for watching.

