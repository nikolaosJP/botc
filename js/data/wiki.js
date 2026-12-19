// Offline article text from https://wiki.bloodontheclocktower.com/ (The Pandemonium Institute).
const WIKI = {
 "chef": {
  "revision": 3193,
  "flavour": "\"This evening's reservations seem odd. Never before has Mrs. Mayweather kept company with that scamp from Hudson Lane. Yet, tonight, they have a table for two. Strange.\"",
  "ability": "\"You start knowing how many pairs of evil players there are.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Chef knows if evil players are sitting next to each other.",
     "On the first night, the Chef learns exactly how many pairs of evil players there are in total. A pair is two players, but one player may be a part of two pairs. So, two players sitting next to each other is one pair. Three players sitting next to each other is two pairs. Four players sitting next to each other is three pairs. And so on.",
     "The Chef detects evil Travellers just like other character types, but only if those Travellers joined the game before the Chef acts."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During the first night, wake the Chef. Show the Chef fingers ('0, 1, 2, etc.') equaling the number of pairs of neighboring evil players. Put the Chef to sleep."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "No evil players are sitting next to each other. The Chef learns a \"0\".",
     "The Imp is sitting next to the Baron. Across the circle, the Poisoner is sitting next to the Scarlet Woman. The Chef learns a \"2\".",
     "An evil Scapegoat is sitting between the Imp and the Scarlet Woman. Across the circle, the Poisoner and the Baron are sitting next to each other. The Chef learns a \"3\".",
     "The Recluse is sitting between the Imp and the Poisoner. The Chef learns a \"1\". Here, the Recluse is registering as evil for the Imp-Recluse pair, but as good for the Poisoner-Recluse pair."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "At the start of the game, your information is not very useful by itself, but can be extremely helpful when combined with the information of your allies. If you can find an Empath, or Fortune Teller, then knowing who is Good or Evil, or who is or is not the Demon, can be very powerful. This is because you know something about their neighbours too. Even learning about a Washerwoman's, Librarian's or Investigator's information can be great. For example, if you know that Evil players are sitting next to each other, and the Investigator says that either player A or player B is a Minion, you know that a neighbour of player A or B is more likely to be Evil.",
     "If an Undertaker sees that an Evil player was executed, you have information about their neighbours. If you got a \"0\", their neighbours are likely good, but you should be suspicious of them if you learnt anything higher.",
     "Your information will be most useful towards the end of the game, so remember to be vocal at that point. When just three players are left alive, and you know for a fact that at least one of them is Evil, the knowledge that Evil players are, or are not, sitting next to each other, can decide the fate of the game. Remind the group of your vital information at this point.",
     "Getting a \"0\" means that no Evil players are sitting next to each other; look for players who are getting up and whispering with each other during the day. They may be Evil, but remember that they may also just be Good players with secrets to tell.",
     "If you know that Evil players are not sitting next to each other, and you believe that a particular player is Evil, you know their neighbours are Good. So, if the player two steps away from you is Evil, then the player sitting between the two of you must be Good.",
     "Getting a \"1\" or more means that Evil players are sitting next to each other. Pay attention to which players are whispering to each other and forming subtle alliances.",
     "Getting a \"2\" can mean that there are two separate pairs of Evil players, or three Evil players sitting in a row. Remember that Evil Travellers count, and this can give you valuable information about their neighbours.",
     "The Spy might not register as an Evil player for your information, giving you an incorrect count. Similarly, the Recluse might register as an Evil player for your information. For you to be able to trust your information, you will need to do what you can to reveal the existence of a Spy or a Recluse as soon as possible. Simply asking the group if anybody is the Recluse is sometimes enough. Finding out that a Spy is in play may require you to use your intuition and to pay attention to which players are dying at night. If it looks like the Demon is killing far too efficiently, then a Spy may be helping them.",
     "If the game is a Teensyville game (any game with just five or six players), then the Demon and Minion won't know each other, and will be desperately trying to find out who each other are. Giving false Chef information to the group can trick the Evil players into trusting the wrong people. For example, saying that Evil players are sitting next to each other, when you know that they are not, means that the Demon may reveal themselves to a Good neighbour accidentally, or that a Minion will not vote for their Good neighbour's execution and will vote for the Demon's execution instead."
    ]
   },
   {
    "heading": "Bluffing as the Chef",
    "items": [
     "When bluffing as the Chef, there are a few things you should keep in mind:",
     "You would have received your information on night one, and so should have it from that point onward. You will have been shown a number.",
     "Claiming that either zero or one pair of evil players are sitting next to each other is usually quite believable. Larger claims, such as two or three pairs of evil players, are statistically more unlikely and therefore less believable. Also, keep in mind that in smaller games, claims that there are two pairs of evil players sitting next to each other won't make sense, as there are only two evil characters in play. In general, even if the Recluse registers as Evil to the Chef, there can never be more pairs of Evil players in the game then there are Evil players. In Trouble Brewing, the only way to exceed 4 is with Evil Travellers.",
     "Giving false information to the group can be very confusing to the good team. If the good team thinks that evil players neighbour each other, but they do not (or vice versa), then they will often tear each other apart due to their own suspicions, whilst you sit back and watch.",
     "Giving true information to the group can confirm some players' alignments, and help the good team figure things out. The upside is that because you have been so helpful, the good team will trust you, and keep you alive. Or, if they think you are evil, then they will often assume that the information you provided to the group was a lie, and then be operating on shaky ground from that point onward.",
     "The Chef is a fairly easy character to bluff as. If you are a beginner, pretending to be the Chef can be a way to spread false information to the group, without needing to continually update your information as the game progresses.",
     "Be wary of the Recluse! If you know that they're sat next to an Evil player, telling the group that there are Evil pairs may accidentally condemn your teammate to an early grave. If you are or have access to a Spy, you may also wish to tailor your information based off the location of the Fortune Teller's Red Herring."
    ]
   }
  ]
 },
 "investigator": {
  "revision": 3194,
  "flavour": "\"It is a fine night for a stroll, wouldn't you say, Mister Morozov? Or should I say... BARON Morozov?\"",
  "ability": "\"You start knowing that 1 of 2 players is a particular Minion.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Investigator learns that a specific Minion is in play, but not who is playing them.",
     "During the first night, the Investigator learns that one of two players is a specific Minion.",
     "They learn this only once and then learn nothing more."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While preparing the first night, put the Investigator's MINION reminder token by any Minion character token, and put the Investigator's WRONG reminder token by any other character token.",
     "During the first night, wake the Investigator and point to the players marked MINION and WRONG. Show the character token marked MINION to the Investigator. Put the Investigator to sleep. Remove the Investigator's reminder tokens when convenient."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "Amy is the Baron, and Julian is the Mayor. The Investigator learns that either Amy or Julian is the Baron.",
     "Lachlan is the Spy, and Lewis is the Poisoner. The Investigator learns that either Lachlan or Lewis is the Spy.",
     "Evin is the Recluse, and Marianna is the Imp. The Investigator learns that either Evin or Marianna is the Poisoner. Here, the Recluse is registering as a Minion—in this case, the Poisoner."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Tell the group what your information is as soon as possible on the first day. You probably won't be able to determine which of the two players is the Minion, but if you are believed, then the good team will probably have enough time to execute both players, guaranteeing that a Minion is dead on the final day.",
     "Whilst your information by itself will probably not be enough to condemn a specific player, it might combine well with another good player's information, such as the Empath or the Chef. If you trust them, you can team up to execute a Minion early in the game, which removes their voting power and gives you an advantage.",
     "If you have a strong suspicion regarding one of the 2 players shown to you, simply say nothing and study their behaviour. If they continually come to the defense of a particular player, that player is likely the Demon. If they continually try to get a particular player executed, that player is probably good. You can reveal this later in the game when you've gathered a solid portfolio of evidence. If the Minion is still alive on the final day then you know that they are likely not the Demon, and should not be executed.",
     "Instead of revealing your information publicly, confide in other members of the town secretly. Someone else may have information that exonerates or condemns one of your choices, and it may be easier to persuade them to tell you what they know in secret.",
     "If you learn that a Scarlet Woman or a Poisoner is in play, it becomes all the more important to execute them as soon as you can! They have powerful abilities that can continue to disrupt the Good team for as long as they are in play.",
     "All minions are dangerous. Even if you learn of a Baron or a Spy, it remains important to execute them. Even if doing so doesn't prevent them from mechanically affecting the game, they still retain their voting and nomination power, and may even go on to become the Imp!",
     "If you learn that any minion other than the Baron is in play in a game with only one minion, you know exactly how many outsiders there are. If more than that number are claiming to be outsiders, then you know that at least one of them is lying.",
     "Beware the Recluse! They may register as a Minion to you. If one of the players you detect is actually the Recluse, the second player could be literally anything, including the Minion you were shown.",
     "Even though one of the players you detect is a Minion, that does not necessarily mean that the other player is good."
    ]
   },
   {
    "heading": "Bluffing as the Investigator",
    "items": [
     "When bluffing as the Investigator, there are a few things you should keep in mind:",
     "You would have received your information on night one, and so should have it from that point onward. You will have been shown two players and one Minion token.",
     "Pick two Good players, and claim that one of them is a Minion to try to get get those players executed. Choosing the Poisoner or Scarlet Woman is usually best if you want the good team to be motivated to execute them both. Good players may not execute a suspected Baron or a Spy immediately, but they might.",
     "If you are the Demon, or even an ambitious Minion, telling the good team an actual Minion can make you look extremely trustworthy, particularly if other good players like the Undertaker support your information. This can be greatly enhanced if the Minion does everything they can to look as evil as possible. After all, the more like a Minion they appear to be, the more like the Investigator you appear to be.",
     "If you falsely claim that a Baron is in play, another evil player will need to claim to be an Outsider at some point. Otherwise, good will eventually question why there is not the appropriate number of Outsiders in play for a Baron and probably execute you. If you can talk privately to an evil player to give them this hint, great. If another evil player claims to be the Investigator and that a Baron is in play, you may want to claim to be an Outsider in order to back up their story.",
     "Communicating your information secretly to one or two good players can sow an enormous amount of distrust. They will often tear themselves apart without you having to do much more.",
     "Claiming to have seen a Minion that is not actually in play can cause much confusion, or back up other evil players' bluffs. For example, bluffing that a Baron is in play will help confirm a Demon who is bluffing as an Outsider. Bluffing that a Poisoner is in play when there is actually a Scarlet Woman, can make good distrust their own information.",
     "If an actual Investigator has already publicly come out with their information, and you are not one of their targets, claiming to be the real Investigator and telling the group that they were one of your two shown Minions can be a great way to make them look Evil. If the real Investigator looks Evil, then the players they accused as potential Minions look Good.",
     "If you are the Spy, or have access to a Spy, they can be invaluable in providing you with powerful targets to undermine with your accusation."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Vizier The Storyteller doesn't declare the Vizier is in play."
    ]
   }
  ]
 },
 "washerwoman": {
  "revision": 2630,
  "flavour": "\"Bloodstains on a dinner jacket? No, this is cooking sherry. How careless.\"",
  "ability": "\"You start knowing that 1 of 2 players is a particular Townsfolk.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Washerwoman learns that a specific Townsfolk is in play, but not who is playing them.",
     "During the first night, the Washerwoman is woken, shown two players, and learns the character of one of them.",
     "They learn this only once and then learn nothing more."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While preparing the first night, put the Washerwoman's TOWNSFOLK reminder token by any Townsfolk character token, and put the Washerwoman's WRONG reminder token by any other character token.",
     "During the first night, wake the Washerwoman and point to the players marked TOWNSFOLK and WRONG. Show the character token marked TOWNSFOLK to the Washerwoman. Put the Washerwoman to sleep. Remove the Washerwoman's reminder tokens when convenient."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "Evin is the Chef, and Amy is the Ravenkeeper. The Washerwoman learns that either Evin or Amy is the Chef.",
     "Julian is the Imp, and Alex is the Virgin. The Washerwoman learns that either Julian or Alex is the Virgin.",
     "Marianna is the Spy, and Sarah is the Scarlet Woman. The Washerwoman learns that one of them is the Ravenkeeper. Here, the Spy is registering as a Townsfolk—in this case, the Ravenkeeper."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Washerwoman is deceptively powerful. Even though you don't gain information on the evil players, you can confirm the identity of a good player. This player should be your focus for the game, because if they have great information, then you have that information too. If they have a useful ability that they choose to use, you can help them use it wisely.",
     "When the Washerwoman is poisoned or is actually the Drunk, they will often get information that is easy to figure out is incorrect—at least compared to other characters. While the Chef has no clue as to whether their \"1\" is incorrect, if both of the players the Storyteller pointed at tell you they're a different character to the one the Storyteller showed you, it is likely that you are the Drunk or poisoned. You can use this information to your team's advantage: if you know you are the Drunk, you know nobody else is; if you think you were poisoned on the first night, nobody else could have been. Furthermore, if your information seems like it's correct, it probably is, because of how easy it is to tell when it's wrong.",
     "You know that of the two players you are shown, one must be the Townsfolk you are shown. Importantly, this means that you know that the person you see is not the Drunk.",
     "To find out which of the two players is the Townsfolk, either ask the group publicly or have a private conversation with each player individually. It is usually best to reveal what you know before the Townsfolk in question says who they are so they trust you more.",
     "If you share your information on the first day, and speak up quickly, the good team has some solid information to begin with. This is particularly useful if you confirm another information-receiving Townsfolk like the Empath or the Fortune Teller.",
     "Waiting until the final day - or at least very late in the game - to share your information with the group can also be very useful. If you can keep the Townsfolk that you know alive until the final day, then you know one player who is not the Imp! This can either make the Demon player obvious to you, or at least reduce the possible Demon players down to 1 in 2 instead of 1 in 3.",
     "Talk to the Townsfolk player that you know, and secretly let them know that you know who they are. This way, you can hopefully form an alliance, and can come to each other's defence if either of you are nominated for execution, whilst avoiding telling the group (and therefore the evil team) who the other is. This is particularly useful if you learn a character that the Demon really wants to attack, like the Fortune Teller, or even a character that the Demon wants to avoid attacking at all costs, like the Ravenkeeper or the Soldier.",
     "After talking to the Townsfolk that you know in private, and confirming who they are, you can tell the group that they are a different character than they actually are. This strategy is useful if you want to protect a powerful Townsfolk from characters like the Poisoner, or to trick evil players into attacking a Townsfolk that has already used their ability, such as the Chef.",
     "You can claim to be a more powerful character than you actually are. You start with all the information you're going to get, so if the demon kills you, they aren't killing the Slayer or the Fortune Teller. You may also want to consider nominating a Virgin, and confirming yourself, the Virgin, and the Townsfolk you were shown all to be good.",
     "Sometimes the Storyteller will point to evil players as possible Townsfolk to you. If you think this might be the case, don't say directly which Townsfolk you know to be in play. You might instead state a false Townsfolk character to try and trick evil players into admitting to being a character that you didn't learn, or you can tempt good players into revealing their Townsfolk character to you before you reveal what you know to them. This allows you to trust them more... but they may trust you less!",
     "If the 'wrong' player the Storyteller pointed to is an evil player, telling them the Townsfolk you saw may alert the Imp to the presence of the character you saw. If you saw the Empath, for example, telling the Demon that may cause the Empath to be killed in the night.",
     "The two of you can reveal your characters publicly to the group, without having a private conversation beforehand. This goes a long way towards proving publicly that you are both telling the truth.",
     "Publicly reveal which character is in play, but not which player it is. This way, the evil team gets little information, but the Townsfolk in question will trust you, and will look more trustworthy when they reveal who they are to the group.",
     "You could claim to be the Washerwoman and point to a player you suspect is evil, stating that they are the Townsfolk you learned about. An opportunistic evil player may pounce on an opportunity to appear good, and claim that they are, in fact, the Townsfolk you learned about, thus outing them to you as, at the very least, a liar.",
     "Beware of the Spy! They may register as a Townsfolk character to you. That player who you think is the Investigator may not be the Investigator after all...",
     "Remember that while the Spy is likely to know that you've seen them as a Townsfolk, they won't know which Townsfolk you've seen them as."
    ]
   },
   {
    "heading": "Bluffing as the Washerwoman",
    "items": [
     "When bluffing as the Washerwoman, there are a few things you should keep in mind:",
     "You would have received your information on night one, and so should have it from that point onward. You will have been shown two players and one Townsfolk token.",
     "Claim to be the Washerwoman and point to at least one evil player. Then, name the Townsfolk character (preferably one that you suspect/know is not in play). If that evil player is clever, they may realize that you are trying to make them look good, and claim to be that Townsfolk. For example, if you point to the Imp and a random good player, and say that one of them is the Monk, then the Imp may claim to be the Monk, which makes you both look good.",
     "If a good player claims to be a particular Townsfolk character, you can claim to be the Washerwoman, and confirm that they are who they say they are. This can help them to trust you, and lead them astray with their own information.",
     "Immediately upon awakening, tell the group that a particular Townsfolk is in play. Cross your fingers and hope that you are correct! If you are, great. If not, an evil player may bluff as the Townsfolk you claimed is in play.",
     "The Washerwoman can be a difficult bluff, because sometimes the Townsfolk you say is in play, isn't. If this happens, you can always claim to be the Drunk or poisoned. Another option is to claim that Washerwoman was a bluff, and that you are actually a character that is more powerful later in the game such as a Slayer or an Undertaker, and that you were trying to look like a character that has already used their ability so that the Demon would not attack you.",
     "If you are the Spy or have access to a Spy, they can be invaluable in providing you accurate information to back up your story."
    ]
   }
  ]
 },
 "clockmaker": {
  "revision": 3792,
  "flavour": "\"Do not disturb me. The tick must continue, for the circle is life and contains all things—all answers—in its divine machinery. I must work.\"",
  "ability": "\"You start knowing how many steps from the Demon to its nearest Minion.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Clockmaker learns the distance from the Demon to their nearest Minion.",
     "The Clockmaker only learns this on the first night.",
     "The distance is the number of seated players, starting from the player next to the Demon and ending at the nearest Minion, either clockwise or counterclockwise."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During the first night, wake the Clockmaker. Show fingers (1, 2, etc.) equaling the distance in players from the Demon to the nearest Minion, starting with the player neighboring the Demon closer to that Minion. Put the Clockmaker to sleep."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Fang Gu is sitting next to the Pit-Hag. The Clockmaker learns a \"1\".",
     "Clockwise from the No Dashii sit the Dreamer, the Snake Charmer, and then the Evil Twin. Counterclockwise from the No Dashii sit the Mutant, the Sweetheart, the Philosopher, the Sage, and then the Witch. Because the Witch is five steps away from the Demon, and the Evil Twin is three steps away from the Demon, the Clockmaker learns a \"3\".",
     "The Fang Gu neighbors two Travellers, one good and one evil. Neighboring one of these Travellers is a Cerenovus. During the first night, the Clockmaker learns a \"2\" because evil Travellers are not Minions."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "You don't have to give your information out immediately; wait a couple of days so that you can observe the other players and see if you uncover anything suspicious while the evil team thinks the pressure is off.",
     "Your information is most valuable if you can identify a Minion. Figure out which player is a Minion, and you can pin down some very likely Demon suspects. You should try to coordinate with other good players in the game to uncover this information. Many players detect players of an evil alignment (like the Oracle and the Seamstress), while others detect the Demons and Minions directly (like the Flowergirl, Town Crier, or even the Snake Charmer).",
     "If you get a very large number (> 3), then the Minions are probably sitting close together and away from their Demon. Similarly, if you get a very small number (< 2), one of the Minions and the Demon are probably very close together. You can use this information to look at who is talking to whom—watch for players interacting in a way that matches up with what you know.",
     "If you have a suspicion of who you think the Demon is, use your information to locate their possible Minions and observe those players/what information they have, and what information exists about them. Minions tend to have a harder time hiding themselves than a Demon (who knows not-in-play characters), so you can take advantage of this weak point to confirm the Demon.",
     "Your information becomes more valuable as the game goes on and players die. Since the evil players are unlikely to die at night, they tend to survive longer and will support each other and their arguments, thus making themselves more obvious than at the start of the game. Look at which players still alive match up to your information; if they're coordinating or backing each other up, they might be secretly evil!",
     "All of the Minions you'll be facing tend to act obviously, which means that it is also quite obvious when they die. If you notice that suddenly nobody is dying by Witch, being driven mad by Cerenovus, or transformed by the Pit-Hag, then you may have executed one of the Minions. Figuring out who will lead you right back to the Demon! The Evil Twin is a bit of an exception to this since you'll very likely know they're in play from the beginning. This also means you know (up to) four Demon options from the very beginning!"
    ]
   },
   {
    "heading": "Bluffing as the Clockmaker",
    "items": [
     "The standard, easiest way to bluff as the Clockmaker is to tell the group false information on the first day. Since you know how many steps the Demon and Minion are from each other, this incorrect information can lead the good team down the garden path for several days. Remember that a \"1\" means that the Demon and Minion are sitting next to each other.",
     "Giving correct Clockmaker information can actually be quite helpful to the evil team. If they believe that you are good, they will believe your information, and therefore not consider you as a Minion or Demon when figuring out the Clockmaker information, and therefore not arrive at the actual Demon. If instead they believe that you are evil, they will believe that you gave false information, and again avoid the actual Demon.",
     "Surviving the first day is crucial if you are the Demon bluffing as the Clockmaker. As the only character in Sects & Violets that gets information on the first night, and never again, beginner good players will have a tendency to want to execute the Clockmaker on the first day. Waiting until you reveal that you are the Clockmaker until the second day, or beyond, can help you survive the earlier, riskier stages of the game.",
     "Choosing small numbers to give as false information is usually best. If the number you give is half the number of players, then that implies that the Demon and Minion are sitting exactly opposite each other, since either clockwise or anti-clockwise, steps from one player end up at the same player. Also, in games with several Minions, large numbers may imply that the Minions are all sitting in a bunch, which the good players may not believe. Smaller numbers can be just as confusing as bigger numbers. Think carefully about what number you choose.",
     "Since the good team can often get a good idea of who the Minions are by the disappearance of obvious Minion abilities from the game, it can throw a spanner in the works if you kill an obvious-acting Minion at night time. For example, the good team will often realize when they have executed a Pit-Hag (since no more players are changing characters at night), and the heat will be on you to either prove or disprove your Clockmaker information, by killing the player that would be the Demon. However, if you killed the Pit-Hag at night, then the good players are likely to believe that the player executed during the day was actually the Pit-Hag. This may help or hinder your cause, depending on what the good players believe, particularly whether they believe a Vortox is in play or not."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Summoner The Summoner registers as the Demon to the Clockmaker."
    ]
   }
  ]
 },
 "grandmother": {
  "revision": 3839,
  "flavour": "\"Take a jacket if you go outside, dearie. And your thermos. And your scarf. I have a weak heart, you know. Whatever would I do if you caught cold...or worse?\"",
  "ability": "\"You start knowing a good player & their character. If the Demon kills them, you die too.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Grandmother knows who their Grandchild is, but if they are killed by the Demon, the Grandmother dies too.",
     "During the first night, the Grandmother learns their Grandchild—a good player who is a Townsfolk or Outsider. The Grandchild does not learn that they have a Grandmother.",
     "If the Demon kills the Grandchild, the Grandmother dies too. If the Grandchild dies by any other means—such as execution, or another type of death at night—the Grandmother does not also die."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "When preparing the first night, choose a Grandchild by marking any good character with the GRANDCHILD reminder.",
     "During the first night, wake the Grandmother and show them the character token marked GRANDCHILD, then point at the Grandchild player, then put the Grandmother to sleep.",
     "If the Demon kills the Grandchild, the Grandmother dies—mark them with the DEAD reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "During the first night, the Grandmother wakes and learns that Julian, their Grandchild, is the Professor. Three nights later, Julian is killed by the Demon, so the Grandmother dies too.",
     "The Grandmother knows that Lewis, their Grandchild, is the Gambler. Lewis gambles and dies because of it. The Grandmother remains alive.",
     "The Grandmother knows that Sarah, their Grandchild, is the Tinker. Sarah is killed by the Demon, but the Grandmother is drunk because of the Sailor, so the Grandmother remains alive."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Protect your beloved grandchild! They are almost certainly good, and that is a certainty that is rare and precious in Bad Moon Rising. Also, if they're killed by the Demon, you will die too—extra motivation!",
     "Talk to your grandchild, feed them cookies, and get them to trust you! Unlike similar characters like the Washerwoman, your information is so absolute since you only learn one player and their identity—there's no benefit to getting them to admit who they are first unless you sincerely doubt your sobriety. When you get a chance, reveal that you know their character and how, and you will have a lot of trust from the get go.",
     "Don't reveal the identity of your grandchild to anyone! If the evil team know how you are connected, they'll absolutely want to kill them and score your death as a free bonus. Keep them secret to keep them safe.",
     "Reveal your identity and your grandchild early to a couple of players. This has a couple of bonuses—if these people are trustworthy, they will know to trust you and your grandchild in turn. However, if you and your grandchild suddenly die, you can look at these players with great suspicion—it's possible that one of them is actually the Demon! (If you suspect you're talking to evil players, you don't have to tell them who your real grandchild is...)",
     "There are many ways to build trust with the good team using your information!",
     "Encourage protective characters to cover your grandchild. If you know the identity of an Innkeeper, or your grandchild is close to a Tea Lady, try getting things set up so that your grandchild can be covered at night, keeping both of you safe.",
     "Similarly, you can warn away players like the Sailor and the Exorcist, who will be making your grandchild drunk OR just wasting their ability on someone you know for certain is good.",
     "Finally, you can encourage the Gambler and the Chambermaid to use their abilities on you or your grandchild, expanding the circle of trust when your information lines up!",
     "If you and your grandchild are the only ones to die at night, you probably died because of your ability. If you suspect this is the case, make sure to let the good team know, as otherwise two deaths at night is an early indicator that the deadly Shabaloth or Po is lurking, when in fact the Zombuul or Pukka are still very viable options.",
     "Don't talk to your grandchild right away. Whispering together, especially in the early days of the game, will attract both good and evil attention, and a Demon may just pick you two off on suspicion that you're Grandmother and grandchild.",
     "Reveal to the group that you are the Grandmother, but without saying which player your grandchild is. For example, you can simply say \"I am the Grandmother, I know there is an Exorcist in the Town\", or something similar. This lets the group know that you are a Townsfolk character, and also lets them know to expect an Exorcist to reveal themselves at some stage."
    ]
   },
   {
    "heading": "Bluffing as the Grandmother",
    "items": [
     "The easiest way to bluff as the Grandmother is to claim that you are the Grandmother, and claim that an evil player is your grandchild. You probably won't want to do this on the first day, since most Grandmothers take a day or two to reveal their information. Waiting a day or two also gives your fake grandchild a chance to tell the group who they are, so you can copy them. Or, you can simply say that you are the Grandmother, declare that an evil player is a particular good character, and hope that they see what you are doing, and claim to be that character too.",
     "Convince a good player that you are their Grandmother. This is easiest to do if the good player has revealed their character to you beforehand, or revealed their character publicly. If you know their character, you can tell the group the same thing. If you don't know their character, you can have a guess... or refuse to say anything at all.",
     "Ask your fellow evil players to secretly find out which good players are which, and to get this information back to you. Once you know the identity of a good player without that good player knowing that you know, it is much easier to convince them that you are their Grandmother.",
     "Bluff as the grandchild! You can claim to be a good character and still claim to be the grandchild. Tell the group that the Grandmother has approached you privately, and you trust them completely. Hopefully, an evil player will later claim to be the Grandmother and corroborate your story."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Leviathan If the Leviathan is in play and the Grandchild dies by execution, evil wins.",
     "Riot If Riot is in play and the Grandchild dies by execution, evil wins."
    ]
   }
  ]
 },
 "librarian": {
  "revision": 3256,
  "flavour": "\"Certainly, madam, under normal circumstances, you may borrow the Codex Malificarium from the library vaults. However, you do not seem to be a member.\"",
  "ability": "\"You start knowing that 1 of 2 players is a particular Outsider. (Or that zero are in play.)\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Librarian learns that a specific Outsider character is in play, but not who is playing them.",
     "During the first night, the Librarian learns that one of two players is a specific Outsider.",
     "They learn this only once and then learn nothing more.",
     "The Drunk is an Outsider. If the Librarian learns that one of two players is the Drunk, they do not learn the Townsfolk that the Drunk's player thinks they are."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While preparing the first night, put the Librarian's OUTSIDER reminder token by any Outsider character token, and put the Librarian's WRONG reminder token by any other character token.",
     "During the first night, wake the Librarian and point to the players marked OUTSIDER and WRONG. Show the character token marked OUTSIDER to the Librarian. Put the Librarian to sleep. Remove the Librarian's reminder tokens when convenient."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "Ben is the Saint, and Lewis is the Baron. The Librarian learns that either Ben or Lewis is the Saint.",
     "The Storyteller decides that the Recluse registers as a Minion, not an Outsider. There are no other Outsiders in play. The Librarian learns a \"0\".",
     "Abdallah is the Drunk, who thinks they are the Monk, and Doug is the Undertaker. The Librarian learns that either Abdallah or Doug is the Drunk. The Drunk is Abdallah's actual character, even though he thinks he is the Monk."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "It is vital to figure out early which of the two players is the one you have information about. The player that you know is good even if they are an Outsider - while their ability may be detrimental to the good team, they are a guaranteed good vote and also one player who you know for sure is definitely not the Demon.",
     "If you get a 0, this information is super powerful if you aren't the Drunk or poisoned, as then you know for sure there are no Outsiders in the game. This means there is no Baron in play, and any Outsider claims are probably evil players bluffing. You can also try to encourage Outsider bluffs by lying about your information and claiming there is at least one Outsider in play; a Minion or Demon may jump on that to back up their bluff.",
     "You learn your information on the first night of the game. Revealing what you know early can help confirm a player as good, which might in turn confirm other information from Townsfolk like the Empath or the Ravenkeeper.",
     "If you do not reveal your information until late in the game and the player you are confirming is still alive, then you can reveal them on the final day or close to it, taking them out of contention as a potential Demon and reducing the number of players for the good team to deliberate on from 3 to 2.",
     "Because you get all of your information at the start of the game, you might find it useful to confirm it by nominating a Virgin. Alternatively, you might want to claim to be something more powerful to incite the demon into attacking you rather than the Undertaker or the Monk.",
     "Characters like the Saint would rather die at night than by execution. Since Outsiders are generally not targets a Demon will want to kill, you can try to bait the Imp into attacking them during the night. Perhaps you could imply that they are a powerful Townsfolk, or else you can make it known that they are confirmed not to be the Demon, meaning the real Demon will have to kill them in the night or have only 1 other person who might be the demon at the end of the game. In either case, the Imp attacking an Outsider means they aren't attacking an Empath or a Fortune Teller.",
     "If you see that your two shown players are the Drunk, it is a good idea to communicate this early, especially if they think they are actually a character who receives information. Knowing that their information may be wrong is information in itself.",
     "Alternatively, you can deliberately give false information about who the Drunk is - the Demon is less likely to attack a player they think is the Drunk, which means that you can protect players who are sober and getting information while getting the Imp to target the actual Drunk instead.",
     "If you see two players as the Drunk, remember that you might be the real drunk!",
     "Giving away your information freely will mean that the other player can trust you, but not that you can necessarily trust them - it is always possible they are an evil player simply agreeing with you to shore up their own bluff. In turn, asking the player to reveal to you means you can trust them, but not that they can trust you. Try to find a middle ground where it's reasonable that both of you knew the information. For example, you could share a small list of characters they could potentially be, and get them to pick from the list who they are."
    ]
   },
   {
    "heading": "Bluffing as the Librarian",
    "items": [
     "When bluffing as the Librarian, there are a few things you should keep in mind:",
     "You would have received your information on night one, and so should have it from that point onward. You will have been shown two players and one Outsider token.",
     "You can use your information to back up a fellow evil player and make them look good. This lends credibility to their claim (especially if they are claiming to be a Saint or Recluse) and allows you to work with them directly as you are both 'good players' who know each other.",
     "You can also use your information to back up a good player. A Saint who is having trouble being believed, or a Butler looking for someone to trust will appreciate a Librarian confirming them, and will be more willing to trust and vote with you.",
     "Naming two good players as the Drunk can cause them to doubt their information, or undermine powerful characters like the Mayor. The Drunk is a very safe option, since the people that you pick will not be able to confirm your information (at least for a while).",
     "You can also name one of your fellow evil players as a potential Drunk. This means that if they mess up their bluff (e.g. giving information that doesn't make sense, dying as the Soldier) that's fine - they're obviously just the Drunk!",
     "As a show of confidence, immediately reveal which Outsider is 'in play' very early in the game, but don't name your 'players'. This can lead to a good player confirming your information, or it can allow an evil player to jump in and bluff if you are wrong.",
     "If you are the Spy or have access to a Spy, they can be invaluable in providing you accurate information to back up your story."
    ]
   }
  ]
 },
 "empath": {
  "revision": 3197,
  "flavour": "\"My skin prickles. Something is not right here. I can feel it.\"",
  "ability": "\"Each night, you learn how many of your 2 alive neighbors are evil.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Empath keeps learning whether their living neighbors are evil.",
     "The Empath only learns how many of their neighbors are evil, not which one is evil.",
     "The Empath does not detect dead players. So, if the Empath is sitting next to a dead player, they do not get info about that dead player. Instead, they get info about the closest alive player in that direction.",
     "The Empath acts after the Demon, so if the Demon kills one of the Empath's alive neighbors, the Empath does not learn about the now-dead player. The Empath's information is accurate at dawn, not at dusk."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Empath. Show them fingers (0, 1, or 2) equaling the number of evil players neighboring the Empath. Put the Empath to sleep."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Empath neighbors two good players—a Soldier and a Monk. The Empath learns a \"0\".",
     "The next day, the Soldier is executed. That night, the Monk is killed by the Imp. The Empath now detects the alive players sitting next to the Soldier and the Monk, who are a Librarian and an evil Gunslinger. The Empath now learns a \"1\".",
     "On a later night, there are only three players left alive: the Empath, the Imp, and the Baron. No matter who is seated where, the Empath learns a \"2\"."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "You get information based on the state of the game when you wake up (after the Demon has killed that night). This means that if one of your neighbours died in the night, you immediately start to learn about the next living player.",
     "The information you receive should inform how you handle your neighbours.",
     "If you get a \"0\", you are (probably) sitting between two good players who you can coordinate with and might want to try to keep alive.",
     "If you get a count of \"1\", then one of your neighbours is trustworthy, and one is not. You should try to determine which one of your neighbours you trust, and eliminate the other one.",
     "If you get a count of \"2\", then you are sitting between two evil players, and should probably look to change that as soon as possible.",
     "If you trust your neighbours, keeping them alive drastically narrows the list of demon suspects.",
     "If your neighbours die, you will receive new information on the next nearest living player to you. Getting your neighbours killed means you know more. Coordinating with an Undertaker to confirm the identities of your neighbours and getting new information down the line is a powerful combo. Even if your neighbours are both good, it can be worth executing a Slayer who has used their ability so that you know if you can trust the information from the Fortune Teller the other side of them.",
     "Coming out with your information early (especially if you know you're sitting near evil players) can help you coordinate with the rest of the good team to further check out your suspects.",
     "Waiting to reveal your information means that you can protect your good neighbours or keep an eye on your evil ones, as well as gather a wider portfolio of information.",
     "If you get a count of \"1\" or \"2\", consider telling your neighbours you got a count of \"0\" instead. This will make you appear to be the Drunk or poisoned, and the evil team may be more inclined to keep you alive since you do not appear to be a threat. You could also try claiming to be the Soldier or another character the Demon doesn't want to attack. Remember to come out with your real information before the end of the game!",
     "Travellers who neighbour you count for your information. If you're suddenly getting a \"1\" when previously you were getting \"0\", look to the newly arrived Traveller with some suspicion.",
     "Beware the Spy! They may register as good for you, and give you an incorrect count. Additionally, the Recluse may register as evil, making you believe you are sitting next to an evil player when that is not actually the case."
    ]
   },
   {
    "heading": "Bluffing as the Empath",
    "items": [
     "When bluffing as the Empath, there are a few things you should keep in mind:",
     "Every night, including the first night, you would have been woken and shown either a \"0\", \"1\", or \"2\"",
     "Claiming you got a \"0\" will compel your good neighbours to trust you, allowing you to build up trust and redirect them away from your fellow evil team. This claim can also protect a fellow evil player, and give you a good reason to speak in secret.",
     "Falsly claiming that you got a \"1\" will allow you pit your good neighbours against each other, and undermine both of them in the eyes of the group. You can still use this to build up trust with a neighbour (by telling them you believe they're the good one), but also allows you to gun for the execution of your neighbour.",
     "Claiming that you got a \"1\" when you neighbour an evil player, is dangerous, but can pay off. If you are a Scarlet Woman and claim you got a \"1\" when sat next to the Imp or vice versa can make it look to the rest of the group like if one of you is evil, the other is good - but be careful, because they might just decide to execute both of you.",
     "Claiming to get a \"2\" is a more difficult but also more devastating bluff. Both of your neighbours will know you are lying and are evil, but if the group believes you, then you're undermining two good players and hopefully wasting the good team's time on executions.",
     "When your neighbours die, you can try changing up your count - this can be used to further damn the recently dead, or to imply the surviving neighbour was evil all along. If you are trying a risky bluff, be conscious of this - claiming to still get a \"2\" after one of your evil neighbours has been killed might cast doubt on you.",
     "An Empath is a powerful character, especially as their neighbours die and they get new information on other players. If you are alive in the late game, it may be seen as suspicious. Being secretive about who you are among the players, or claiming to be the Drunk/poisoned are both great ways to justify your longevity if the group is getting suspicious."
    ]
   }
  ]
 },
 "sailor": {
  "revision": 3837,
  "flavour": "\"I'll drink any one of yer under the table! You! The chatterbox! Reckon you can take me? No? Howza 'bout you, Grandma? You ever tried Old McKilly's Extra Spiced Rum before? Guaranteed to put hairs on yer chest! Step aboard, aye!\"",
  "ability": "\"Each night, choose an alive player: either you or they are drunk until dusk. You can't die.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Sailor is either drunk or getting somebody else drunk. While the Sailor is sober, they cannot die.",
     "Each night, the Sailor chooses a player, who will probably get drunk.",
     "If they choose themself, they lose their \"cannot die\" ability until they become sober.",
     "If the Sailor chooses a dead player accidentally, the Storyteller prompts them to choose again.",
     "If the Sailor chooses another player, the Storyteller chooses which player is drunk. If they choose a Townsfolk, the Storyteller will usually make the Townsfolk drunk, but if an Outsider, a Minion, or the Demon is chosen, then the Storyteller will usually make the Sailor the drunk one.",
     "While sober, the Sailor cannot die, even if they have not yet woken at night to go drinking."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Sailor. They point at any player. Put the Sailor to sleep. Either the Sailor or this chosen player becomes drunk—mark them with the DRUNK reminder.",
     "If the sober Sailor would die, the Sailor remains alive. If the sober Sailor is executed, declare that this player is executed but remains alive. (Do not say why.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Sailor chooses the Exorcist, and the Storyteller decides that the Exorcist is drunk. That night, the Sailor is attacked by the Shabaloth. The Sailor remains alive. The next day, the Sailor is executed but remains alive.",
     "During the day, the Gossip made a public statement they thought was false, but was actually true. That night, the Gossip ability kills a player. The Sailor has made themself drunk, and the Storyteller decides that the Sailor dies.",
     "The Sailor chooses the Mastermind, but the Storyteller decides that the Sailor is drunk. The next day, the Sailor asks to be executed to \"prove they are the Sailor,\" but dies because they're drunk."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "If you chose a Townsfolk at night, you are probably sober. If you chose an Outsider, Minion, or Demon, you are probably drunk. The Sailor's ability to stay alive is extremely powerful, and the Storyteller will usually take every opportunity to make the good team pay for that by making Townsfolk drunk wherever possible, and by making you drunk whenever you choose a non-Townsfolk.",
     "Pick players that you'd like to see drunk, such as players that you suspect of being evil, or Townsfolk that are currently less useful than others. A drunk Grandmother or Fool is probably going to be less harmful than a drunk Exorcist or Courtier.",
     "Maximize your survivability by going out of your way to make other players drunk. If you keep choosing Townsfolk, particularly powerful Townsfolk, you can survive until the final day much more easily than other players.",
     "Tell players who you have chosen at night so they know they might be drunk. This is crucial. For example, a drunk Innkeeper will need to know that it is possible that their ability didn't work the night when there were no deaths, or the drunk Chambermaid will need to know that their information might be false.",
     "Communicate with other players to find good candidates to make drunk. You won't want to be hitting the bars with any old Tom, Dick, or Harry... you're the distinguished sort. If you can find out which players are which characters, you'll be able to work as a team better. Drunker, but better.",
     "You can prove that you are the Sailor by deliberately getting executed. If you are sober, you won't die. From this point on, if the group is convinced that you are indeed the Sailor and not simply protected by the Devil's Advocate, then you should be able to stay alive until the final day, which gives the good team a drastically increased chance of finding the Demon. After all... they know it's not you."
    ]
   },
   {
    "heading": "Bluffing as the Sailor",
    "items": [
     "Unlike a real Sailor, you will probably die if you are executed! Unless you have a wily Devil's Advocate helping you out, it's probably best to avoid getting yourself killed just to prove a point. Some towns will be particularly gung ho about this, so approach with caution and give your group better options to kill that day.",
     "Try to convince powerful characters that they are drunk because of you. If someone has just revealed they are the Tea Lady who is suspicious of an evil neighbor? Well oh no! You've been picking them every night, so it's probably why their ability didn't work. Even the possibility that they were drunk will shake up a good player's convictions.",
     "Use your \"caused drunkenness\" to cover for other evil players. For example, if a Minion is bluffing as the Chambermaid and pulls out a number that doesn't gel with what the town knows? Well, they were drunk, of course—no wonder they got it all wrong!"
    ]
   }
  ]
 },
 "chambermaid": {
  "revision": 3836,
  "flavour": "\"I ain't seen nothin' untoward, Milady. Begging your pardon, but if I did see somethin', it certainly weren't the master o' the house sneaking into the professor's laboratory 'round eleven o'clock and mixing up fancy potions, just like you said, Miss.\"",
  "ability": "\"Each night, choose 2 alive players (not yourself): you learn how many woke tonight due to their ability.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Chambermaid learns who woke up at night.",
     "Each night, the Chambermaid chooses two players and learns if they woke tonight. They must choose alive players, and may not choose themself. This does not detect which of those players woke, only how many.",
     "This ability only detects characters who woke in order to use their ability. It does not detect characters who woke for any other reason—such as if the Storyteller woke a Minion to let them know who the Demon is, woke the Demon to give them their starting Demon info, woke a player due to the ability of a different character, or woke someone accidentally.",
     "If the character woke on a previous night but not this night, they are not detected by the Chambermaid.",
     "Players that woke tonight due to their ability but are drunk or poisoned still count as having woke tonight.",
     "If the Chambermaid chooses a dead player accidentally, the Storyteller prompts them to choose again."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Chambermaid. They point at any two alive players except themself. Show the Chambermaid fingers (0, 1, or 2) equaling the number of chosen characters who woke tonight. Put the Chambermaid to sleep.",
     "Do not wake the Chambermaid if there are not two players alive to be chosen (due to the Mastermind, Zombuul, etc.)."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Chambermaid chooses the Exorcist and the Innkeeper, and learns a \"2\". The next night, the Exorcist chooses the Shabaloth, which will wake the Shabaloth. Later, Chambermaid chooses the Shabaloth and the Fool. Since the Shabaloth only woke due to the Exorcist ability, the Chambermaid learns a \"0\".",
     "It is the second night. The Chambermaid chooses the Grandmother and the evil Goon, and learns a \"2\". The Goon will wake tonight, but the Chambermaid is drunk.",
     "It is the first night. The Chambermaid chooses the Assassin and the Moonchild, and learns a \"0\" because the Assassin does not wake to use their ability on the first night. The next night, they choose the Assassin and the Gossip. The Assassin woke but did not use their ability. The Gossip ability was used, but the Gossip does not wake to use it. The Chambermaid learns a \"1\"."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Your ability does not outright detect evil players—it detects players who are lying about their character ability. This can catch out players who are good AND evil, since many good players have a reason to be dishonest about their character... at least initially. If you catch someone out in a lie, see what they have to say for themselves. Good players will usually come clean about their real character, while evil players will have to choose between picking a second bluff to match your information or doubling down on their claim.",
     "Pick players to verify their claims. If someone is claiming to be the Gambler, they'll wake up every night—check them and see if they're being honest. As another example, someone claiming to be a Courtier will only wake up each night until they've used their ability—if they're claiming to have used their ability, you can check to see if that's true by seeing if they wake up the next night!",
     "Early in the game, you can tell players what you know about them before they have revealed their character. This helps them to trust you.",
     "Pick the same players a couple of nights in a row. Some characters don't act consistently every night. For example, an Assassin claiming to be an Innkeeper could wake up one night when you check them, appearing to be legitimate. However once they have killed, they do not wake up again, meaning that checking them for a second night will give them away as being dishonest.",
     "Find a player with an ability that doesn't act at night (like the Fool or Minstrel)—if you trust this player, you can use them as a base for checking a single person thoroughly. Since the Fool or Minstrel will always give you a 0, you know that any read of 1 must be coming from the other player that you select. This method is slower and garners you less information about the entire town overall in favor of getting a narrow and accurate focus on one player.",
     "Pick as many players as you can, casting a wide net and getting a good amount of information on the entire town. Death can come at any time in Bad Moon Rising, and broad information will give you a lot of options to work with when comparing to other players and their information/claims."
    ]
   },
   {
    "heading": "Bluffing as the Chambermaid",
    "items": [
     "If you learn which good players are which characters, you can claim to have chosen them, and give correct information about their night time activities. This makes them look trustworthy, and makes you look trustworthy too.",
     "If you don't know which good players are which characters, you can throw caution to the wind, and give information that doesn't match their night time activities. For example, if you claim to have chosen players who are saying that they are the Exorcist and the Innkeeper, but you say that only one of them woke, it is likely that the good team will distrust the Townsfolk before they distrust you.",
     "Confirm evil players, to help your team look trustworthy. You can either listen to which bluffs your teammates are making, and then give information that matches those bluffs, or you can give information (and maybe a wink, for the slow-on-the-uptake teammate) and hope that your fellow evil players realize that they should bluff as characters that match your Chambermaid information.",
     "If you don't know who is who, telling the group that you received a 1 is safer than a 0 or a 2. If you give a 0, and one of your chosen players actually woke up, they know you are lying. If you give a 2, and either player didn't wake up, they know that you are lying. But, if you give a 1, then whether or not a player woke, they won't know whether you are lying, or if you are the Chambermaid and the other player you chose is lying.",
     "If you are a good player, bluffing as the Chambermaid can be good way to intimidate a player into telling the truth about their character. If you suspect that they are lying (or they haven't said anything at all), you can claim to know whether they have woken up at night, which might prompt them into changing their character bluff (if evil), or revealing who they really are (if good). The Chambermaid is fairly unique in this ability to detect whether people are lying, without detecting whether they are good or evil."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Mathematician The Chambermaid can detect if the Mathematician will wake tonight."
    ]
   }
  ]
 },
 "snakecharmer": {
  "revision": 3788,
  "flavour": "\"Effendi... I am but a humble man, but my pipe is golden and a single tune will tame the wildest djinn, Inshallah. They say that greed hangs more men than rope. But not I, Effendi... not I.\"",
  "ability": "\"Each night, choose an alive player: a chosen Demon swaps characters & alignments with you & is then poisoned.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Snake Charmer learns player after player that is not the Demon... but becomes the Demon if they get either too greedy or too bold.",
     "Each night, they choose a player. If that player is not the Demon, nothing happens. If they are the Demon, the Snake Charmer becomes that Demon and turns evil, and the Demon becomes good and poisoned permanently.",
     "If the Philosopher has the Snake Charmer ability and becomes the Demon, the Demon becomes a poisoned Philosopher."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Snake Charmer. They point at any player.",
     "If that player is not the Demon, nothing happens. Put the Snake Charmer to sleep.",
     "If that player is the Demon, the old Snake Charmer changes into the new (evil) Demon, and the old Demon changes into the new (good) Snake Charmer—swap the Snake Charmer token and the Demon's token. The new Snake Charmer is poisoned—mark them with the POISONED reminder. Wake the new Demon and show them the YOU ARE info token, a thumbs-down, the YOU ARE token, then the Demon's token. (This shows they are now evil and the Demon.) Put the new Demon to sleep. Wake the new Snake Charmer and show them the YOU ARE info token, a thumbs-up, the YOU ARE info token, then the Snake Charmer token. (This shows they are now good and the Snake Charmer.) Put the new Snake Charmer to sleep.",
     "In the strange situation that the Snake Charmer is evil, or the Demon good, swap their alignments as appropriate."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Snake Charmer chooses a player who is the Pit-Hag, so nothing happens. The next night, the Snake Charmer chooses themself, so nothing happens.",
     "The Snake Charmer chooses a player who is the Vigormortis. The Snake Charmer immediately becomes the evil Vigormortis, and the Vigormortis becomes the good Snake Charmer and is poisoned.",
     "The Pit-Hag turns themself into the Snake Charmer. Then, the Snake Charmer—formerly the Pit-Hag—chooses a player who is the Fang Gu. The Snake Charmer becomes the Fang Gu, and the Fang Gu becomes the poisoned Snake Charmer. Both remain evil."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Snake Charmer exists in a state of duality. At any given moment, you may turn evil and begin betraying your team. Until that happens, though, you are good and playing for the good team, and your information is incredibly useful (knowing who isn't a Demon is just as important as knowing who the Demon is!). Unlike the other players, you are not playing so much for a team but for yourself, and for the team that you want to end up on.",
     "Play cautiously; select only a few players to confirm as not the Demon. Aim for players you expect to survive for a while—if you have players alive on the final day who are not the Demon, then that can bring your odds down from 1 in 3 to 1 in 2! Once you reach a point where you're satisfied with the information gathered (or you just don't want to risk it anymore), keep in mind that you can always choose yourself at night to safely avoid becoming the Demon!",
     "Play recklessly! Select as many players as you can—the more you have confirmed as not the Demon, the more powerful you are! This method increases your odds of being the Demon, but if you remain good for the entire game, you'll have a TON of powerful information to utilize against the evil team. And if you turn evil... well, it probably doesn't bother you that much if you're taking such big risks.",
     "Don't tell anyone you're the Snake Charmer unless you are sure that you are not going to be the Demon. Even when playing carefully, there's always the chance you will flip to evil with one unlucky pick. The Demon you just stole from is now good and has a large incentive to reveal what happened to them—if anyone knows you are the Snake Charmer when the Demon claims to have turned good, you are going to be in trouble. Try to avoid revealing until you're dead, OR when you're no longer choosing new players each night.",
     "Remember that every player you pick who doesn't swap you is not the Demon! You are more accurate than a Fortune Teller when it comes to detecting Demons... providing you can get the good team to trust you.",
     "If you stay good, come out with your information eventually—sitting on your information all game will only hurt the good team! If you have become evil... don't admit to being the Snake Charmer, and instead come up with a different bluff on the fly.",
     "Becoming the Demon unexpectedly can be a shock, so try to be ready for the possibility at any time. Have a bluff ready, or if worst comes to worst, just claim that you were the Demon and were just snake charmed. Get in fast and aggressive enough, and the poor Demon you just suckered out of their ability will be scrambling to catch up and prove you as the evil one.",
     "So you were the Demon, and you've just become the Snake Charmer? Never fret—you're playing for the good team now, and a path to victory is still clear. You have a few options—reveal your new alignment, snitch on your Minions, and start a Demon hunt with all of your evil knowledge... or say nothing for a few days. This way, your Minions will still trust you and you can use their powers to hunt out and undermine the new Demon. Secretly telling one or two good players in the meantime can also grant you allies in your stealthy Demon hunt."
    ]
   },
   {
    "heading": "Bluffing as the Snake Charmer",
    "items": [
     "Wait a few days before revealing that you are the Snake Charmer. Either stay silent, or bluff as a different good character. This is the kind of thing a real Snake Charmer would do.",
     "Prepare your information ahead of time. Once you tell the group that you are the Snake Charmer, they will want to know who you have been picking each night. Remember that the Snake Charmer acts on the first night. If you have this information ready to tell the group, they are more likely to believe you.",
     "When you reveal which players you have been choosing at night, leave at least a few chosen players \"unchosen\". If you tell the group that you have chosen all players except 1, then that player must definitely be the Demon—and when they are executed and the game continues, the group will know that you lied. However, if good believes that three players are possibly the Demon, any one of them can be executed and have the game continue without you looking suspicious.",
     "Build trust with good players you've pretended to have checked. Players usually trust players that trust them. Claiming that a particular player is definitely not the Demon makes that player much more likely to feel like you are on their side.",
     "Claim to have chosen evil players at night. If the good team believes you are the Snake Charmer, they will believe that any players you have chosen are not the Demon, and keep them alive too.",
     "If you are the Demon, you can claim to have been turned good by the Snake Charmer! This is risky, as any former Demon is likely to be executed \"just in case\", but can work if you do it later in the game. You can plan all along to bluff this way, or keep it as a backup bluff to use just in case things look dicey. If you were actually turned good by the Snake Charmer, then the original Snake Charmer would now be the evil Demon, so they would be bluffing as a different character—this means that you can claim to be the Demon-turned-good safely. If you do, however, be prepared to tell the group who your Minions were. The good team will want to know who the Minions are, and you can feed them correct or false information, as you prefer.",
     "If you are a Minion, you can claim to have been the Demon that has been turned good by the Snake Charmer! Crazy! If you do this, the good team will want to know who your Minions are, and you will have a difficult decision to make. Will you tell them that player(s) other than your Demon are Minions? Do this if you expect that the good team will want to execute Minions. Will you tell them that your Demon is actually a Minion? Do this if you expect the good team to keep Minions alive, and instead put their efforts into executing the Demon."
    ]
   }
  ]
 },
 "mathematician": {
  "revision": 3786,
  "flavour": "\"Any consistent formal system x, within which a certain amount of elementary arithmetic can be carried out is incomplete; that is, there are statements of the language of x which can neither be proved nor disproved in x. Ergo, you are drunk.\"",
  "ability": "\"Each night, you learn how many players' abilities worked abnormally (since dawn) due to another character's ability.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Mathematician knows how many things have \"gone wrong\" since dawn today.",
     "When an ability does not work in the intended way due to another character's interference, the Mathematician will learn that it happened. They'll learn that something went wrong if a piece of information was false but was supposed to be true, or if an ability should have worked but didn't, due to another character.",
     "The Mathematician does not learn which players this happened to, only how many times it happened.",
     "The Mathematician does not detect their own ability failing.",
     "The Mathematician does not detect drunkenness or poisoning itself, but does detect when drunk or poisoned players' abilities did not work as intended. The Recluse registering as evil to the Chef, and the poisoned Soldier dying from the Imp's attack, would each be detected. The poisoned Empath getting true information would not."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each time a character's ability works abnormally due to another character's ability, mark them with an ABNORMAL reminder.",
     "Each night, wake the Mathematician. Show fingers (0, 1, 2, etc.) equaling the number of characters with ABNORMAL reminders. Put the Mathematician to sleep. Remove all ABNORMAL reminders."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The poisoned Oracle learns that two dead players are evil, but actually three dead players are actually evil. All other character abilities work normally. The Mathematician learns a \"1\".",
     "The poisoned Snake Charmer chooses a Townsfolk player and nothing happens. The drunk Juggler gets correct information. The poisoned Savant learns two pieces of true information. Later that night, the Mathematician learns a \"1\" because the Snake Charmer's and Juggler's abilities worked as normal, while one of the Savant's facts was true when it should have been false.",
     "A Vortox is in play. Five good players got false information. The Witch is drunk, and when the cursed player made a nomination, they did not die. Even though six abilities worked abnormally, the Mathematician learns a \"3\" due to the Vortox's ability."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Your information is valuable, but only if you know what the rest of the town is doing. Get chatty with your fellow players and find out what their information is—figuring out who has an ability that isn't working correctly will help out the good team a lot. Characters like the Clockmaker, Flowergirl, Seamstress, and Oracle (among others) will need your help making sure their information should be acted upon!",
     "Pay attention to game changes that would affect your data, and be wary if your data suddenly changes. If a recent executee is claiming to be the Sweetheart, your number might increment that evening. Alternatively, if you're suddenly getting a \"2\" when you were previously getting a \"0\", you can be suspicious that a Pit-Hag just created a No Dashii.",
     "Make sure to ask your Storyteller what sort of ability malfunctions you're picking up on. In Sects & Violets, you typically detect when good characters have their ability altered due to evil characters, like the No Dashii and Vortox. However, you will also detect character abilities not working as intended due to the Sweetheart after death, or the Philosopher duplicating an in-play character, and a poisoned Snake Charmer trying to use their ability on the Demon to no avail.",
     "Beware of the Vortox! Just like everyone else, all of your information will be false. If you are getting a low number, but it seems like a lot of Townsfolk are getting misinformation, you can suspect that this is in play. In particular, getting a \"0\" when others appear to be getting bad information is a great tell that you are poisoned OR a Vortox is in town.",
     "Getting a read of \"0\" is fantastic, as it means that nobody got bad information or had their ability not work correctly. Everyone should be able to trust their info for that day and night.",
     "Getting a read of \"1\" is also fantastic—this means only one ability didn't work as intended, and if you can figure out who that is, everyone else can trust their information is reliable for that day and night.",
     "If you're getting a read of \"2\" or more, your town might be in trouble. This is a very good sign that multiple sources of poisoning or ability malfunctions are afoot in the town... or that maybe you're the one who is poisoned.",
     "Unlike other townsfolk, the Mathematician doesn't need to be shy in coming out. Not only is your information most useful when shared, but even one night of it is incredibly powerful when it comes to helping the town. Compared to a Flowergirl or a Juggler, you're also just not as much of a threat."
    ]
   },
   {
    "heading": "Bluffing as the Mathematician",
    "items": [
     "Keep your numbers small. Telling the group a \"4\", \"3\", or even a \"2\" can look suspicious. Most of the time, real, legitimate Mathematicians (those with a degree!), usually get a \"0\" or a \"1\" each night.",
     "Be thoughtful when it comes time to give your information for the first night of the game. Fewer characters act on the first night, so giving a \"0\" is safest. Sometimes, a \"1\" is doable.",
     "Be consistent with your information. If you have given \"2\" for each night so far, keep telling the group a \"2\". If you have told the group that zero players' abilities have gone wrong, then switching suddenly to a \"1\" will bring a lot of attention on you. Be prepared. Reducing the number that you give over time is much more believable than increasing it—as players die, the number of malfunctioning abilities would gradually be getting smaller and smaller.",
     "Switch your information up when an obvious change would indicate that it should. For example, if a Sweetheart dies, or if a Philosopher becomes an in-play character, changing your information up would indicate that you are indeed the Mathematician, and that the Sweetheart and Philosopher are also telling the truth.",
     "If you know the type of Demon that is in play, give information that is consistent with the Demon. This makes you look good. For example, if you know a Vortox is in play (and you believe the good team has, or will, figure it out), then giving obviously inaccurate information seems reasonable. Or, if you know a Fang Gu is in play, and you believe the good team has, or will, figure it out, then give information that implies that good abilities are working normally.",
     "If you know the type of Demon that is in play, but you do not believe that the good team will figure it out, then give information that conflicts with this Demon type. If you can make the good team believe that a different Demon is in play, then they will be very confused. For example, if a Vigormortis is in play, you can keep giving a \"1\" or a \"2\" as your information, giving the impression that a No Dashii is in play instead.",
     "As a fake Mathematician, you are particularly suited to supporting the bluffs of other evil players. If they are claiming to be a good character that is suspicious that their ability malfunctioned yesterday, then give a 1 (or more) to make their bluff look more legitimate.",
     "If you are a Minion who is trying get executed late in the game, you can do so easily as the Mathematician. Tell the group you received either a \"0\" or a \"1\" at a time where it would be obviously illogical to do so, and the good team will be hunting for you—but not the Demon—once they figure it out."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Chambermaid The Chambermaid can detect if the Mathematician will wake tonight.",
     "Drunk The Mathematician learns if the Drunk's ability yielded false info or failed to work properly.",
     "Lunatic The Mathematician learns if the Lunatic attacks a different player than the real Demon attacked.",
     "Marionette The Mathematician learns if the Marionette's ability yielded false info or failed to work properly."
    ]
   }
  ]
 },
 "dreamer": {
  "revision": 3790,
  "flavour": "\"I remember the clockmaker. The sky was red and it was raining fractal triangles. There was a smell of violets and a bubbling sound. A woman with glowing eyes and a scraggly beard was hissing at the sky. Then, I awoke.\"",
  "ability": "\"Each night, choose a player (not yourself or Travellers): you learn 1 good & 1 evil character, 1 of which is correct.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Dreamer learns which player is which character, but is never sure.",
     "Each night, the Dreamer chooses a player and learns two characters—one that the player is, and one that the player isn't.",
     "The false character token depends on the chosen player's true character type. If the Dreamer chooses a player who is a Townsfolk or Outsider, the false character token is any Minion or Demon. If they choose a player who is a Minion or Demon, the false character token is a Townsfolk or Outsider.",
     "The Dreamer may not choose themself, and may not choose a Traveller."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Dreamer. They point at any player. If the chosen player's character is a Townsfolk or Outsider, show their character token and any Minion or Demon token to the Dreamer. If the chosen player's character is a Minion or Demon, show their character token and any Townsfolk or Outsider token to the Dreamer. Then, put the Dreamer to sleep.",
     "If the Dreamer chooses an evil player, you can help the evil team if you show the Dreamer the good character that this evil player is bluffing as, or if you show a more secretive character such as the Snake Charmer, Sage, Mutant, or Klutz."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Dreamer chooses a player who is the Mutant. The Dreamer learns that this player is either the Mutant or the Cerenovus.",
     "The Dreamer chooses a player who is the Philosopher that has gained the Flowergirl ability. The Dreamer learns that this player is either the Philosopher or the Vigormortis.",
     "Today, both the Evil Twin and the Artist claimed to be the Artist. That night, the Dreamer chooses the player who is the Evil Twin. If the Storyteller wanted to help the good team, they could show the Evil Twin and the Sweetheart tokens to the Dreamer. But the Storyteller decides to help evil, so they show the Evil Twin and the Artist tokens to the Dreamer.",
     "The Dreamer chooses a player who is the Vortox. The Dreamer's information must be false because the Vortox is in play, so the Dreamer learns that this player is either the Oracle or the No Dashii."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Every time you choose a player, you learn a potential evil character that they could be. Pay close attention to these, because they give you a surprising amount of information even if they are wrong. For example, any player who registers as a Minion cannot be a Demon, so you can exclude them from your list of potential suspects.",
     "Your ability is a fantastic detector for the Vortox and No Dashii, because unlike other players, it can be very easy to confirm if your information is correct or not. If you get one player who doesn't add up, be suspicious. If you get three? It's time to look at other options.",
     "Try to choose players who are not close to you. If you are neighboring a No Dashii, you will be poisoned, and your information will favor the Demon. By choosing someone further away from you in the town, you're much less likely to hit an evil player early and get unreliable information about them. (Feel free to revisit your neighbors in the future though!)",
     "Giving your information tends to be more powerful in the early game rather than later. Fewer people will have publicly stated their character, and since an evil pair often needs time to coordinate, you'll have a better chance of proving you are a good player.",
     "When swapping your information with your chosen target, be careful not to reveal your information first. If you are dealing with an evil player, telling them a potential good character might be feeding them a bluff. Instead, have them reveal to you and see if your information aligns with their claims.",
     "Revealing your information first when swapping information will conclusively prove to the player you're speaking to that you are the Dreamer... providing your information is good. This will allow them to put a lot of trust in you right away, because it's very difficult to have that information otherwise.",
     "Encourage players to not reveal who they are in the early game. If people come out with who they are, you can still check their claim, but it's much harder for you to confirm yourself if everyone is open about who they are from the get go!",
     "Check people who you think are lying, not those you think are telling the truth. Catching players out in a lie is awesome, because you'll know what evil player they are and can decide right then and there if you want them dead.",
     "Check players whom you think are telling the truth; not only does this enable you to back up players whom you trust, but if your information is differs from what you expect, then you can be suspicious that it has been tampered with.",
     "You should never receive information about a Vortox, because the Vortox forces all information received by good players to be false. This means that if the Vortox is in play, your information about them will be incorrect, so you will always receive a different evil character.",
     "If you have an Evil Twin, don't bother checking them. You will receive the Good Twin's character and the Evil Twin for both players, which is... not very useful. One exception: You can check for Vortox this way, since the information would have to be false!"
    ]
   },
   {
    "heading": "Bluffing as the Dreamer",
    "items": [
     "The first day is the toughest. If you reveal who you are early on the first day, you will be doing so before they have revealed who they are. It is easier to select a fellow evil player, and hope that they are savvy enough to cooperate with your bluff. This can be especially successful if you are the Demon, since you know three not-in-play good characters to suggest. For example, if you claim to be the Dreamer, and you claim that your Minion is either the Town Crier or the Fang Gu, it looks like you are in fact the Dreamer if they claim to be the Town Crier.",
     "If you have chosen a player, and you don't know which character they are, encourage them to reveal who they are, then nod sagely and say 'as I expected', or otherwise confirm them. Good players rarely bluff, so will often reveal their actual character if nominated, or simply asked.",
     "Pretend to have chosen players that have already revealed themselves to the group. This way, you make yourself look good to that player. For example, if you tell the Clockmaker that they are either the Clockmaker or the Vigormortis, the Clockmaker is more likely to think that you are good than if you had told them that they were either the Juggler or the Witch.",
     "If you want to make good players look shady, at the risk of making yourself shady too—but hopefully less shady, then you can reveal that you learnt that they were a secretive character, one that would not want to reveal who they are to the group, such as the Sage or the Mutant, Sweetheart, or Klutz. Even after the good player denies being one of these characters, the good team may think that you are indeed the Dreamer, who has gotten useful information.",
     "If you are claiming that a player might be a particular Minion, make sure that you know which Minion is in play, because that is the Minion you want to suggest. For example, if only one Minion is in play, and all players know that Minion is the Witch because a player has already died by nominating, claiming that a player is either the Flowergirl or the Cerenovus doesn't make you look trustworthy. The Storyteller should almost always show real Dreamers in-play Minions, so as to confuse the Dreamer.",
     "When giving information about good players, tend toward revealing that they are possibly a Demon over possibly being a Minion. Good players are more suspicious of possible Demons, and are more likely to execute them.",
     "When giving information about evil players, try revealing that they are possibly a Minion over possibly being a Demon. Good players are less suspicious of possible Minions, and are less likely to execute them than if they thought they were a possible Demon.",
     "Wait for a few days before revealing that you are the Dreamer. This gives you some time to get your story straight.",
     "Never say that you learnt a player was possibly the Vortox! If a Vortox was actually in play, then the Dreamer could never learn that a player was possibly the Vortox, since all Dreamer information would be false."
    ]
   }
  ]
 },
 "fortuneteller": {
  "revision": 3200,
  "flavour": "\"I sense great evil in your soul! But... that could just be your perfume. I am allergic to elderberry.\"",
  "ability": "\"Each night, choose 2 players: you learn if either is a Demon. There is a good player that registers as a Demon to you.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Fortune Teller can detect who the Demon is, but sometimes thinks good players are Demons.",
     "Each night, the Fortune Teller chooses two players and learns if at least one of them is a Demon. They do not learn which of them is a Demon, just that one of them is. If neither is the Demon, they learn this instead.",
     "Unfortunately, one player, called the Red Herring, will register as a Demon to the Fortune Teller if chosen. The Red Herring is the same player throughout the entire game. This player may be any good player, even the Fortune Teller themself, and the Fortune Teller does not know which player it is.",
     "The Fortune Teller may choose any two players—alive or dead, or even themself. If they choose a dead Demon, then the Fortune Teller still receives a nod."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While preparing the first night, put the Fortune Teller's RED HERRING reminder token by any good character token, marking that player as the Red Herring.",
     "Each night, wake the Fortune Teller. The Fortune Teller points at any two players. If either chosen player is a Demon or the Red Herring, nod your head yes. Otherwise, shake your head no. Put the Fortune Teller to sleep.",
     "In smaller games, making the Fortune Teller their own Red Herring is sometimes advised, as the Fortune Teller gets more information that way."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Fortune Teller chooses the Mayor and the Undertaker, and learns a \"no\".",
     "The Fortune Teller chooses the Imp and the Empath, and learns a \"yes\".",
     "The Fortune Teller chooses an alive Imp and a dead Imp, and learns a 'yes'.",
     "The Fortune Teller chooses themself and a Saint, who is the Red Herring. The Fortune Teller learns a \"yes\"."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Getting a 'no' is often more useful than getting a 'yes'. A 'no' means that neither of the two players is the Demon, which narrows down the number of players you have to inspect.",
     "You only learn about Demons. Just because you got a 'no' on somebody doesn't mean that they're good. They could still be a Minion.",
     "If you have a pair of players who you got a 'yes' on, and a pair of players you got a 'no' on, try picking one player from each pair. If you get another 'yes', you know that the player you got a 'yes' on both times is the player you're getting a read on; otherwise, it's the player in your initial 'yes' pair that you didn't pick this time that you should look to.",
     "If you have gotten a 'yes' on players you are suspicious of, getting confirmation of which player is causing your ability to react can give you a clear goal, especially if that player is still alive at the end of the game.",
     "You only have a limited number of nights to gather information. Spending a lot of it focusing on one or two people may give you less to work with in the end game. For this reason, it's usually most efficient to start the game casting a wide net and learn about as many pairs as possible. Then, after you have some general information, start focusing on the players you are most suspicious of.",
     "Remember that the Imp can kill themselves and cause a Minion to become the Demon, and if they're executed, the Scarlet Woman might become the Demon. Even if you got a 'no' on someone earlier in the game doesn't mean they aren't the Demon now. If you think the Demon died, try picking someone you think is a Minion that you previously got a 'no' on and see if your information has changed.",
     "Your false positive is chosen at the beginning of the game and does not move, and you will not receive a false read from more than one player because of your ability. Remember your false register can be anyone, including you, and a 'yes' is not a definite confirmation of a Demon.",
     "You can choose yourself as one of the two players. Since you know you are not the Demon, this enables you to get a read on one specific player. Beware though, the Storyteller can make you your own false positive, so this may not always be effective.",
     "Be aware of the Recluse, who may register as the Demon to you. This is not the same as the Red Herring.",
     "Claiming to be a character that the Demon would not want to kill, such as the Saint, Soldier, or Ravenkeeper can help you survive longer, allowing you some much needed time to gain useful information."
    ]
   },
   {
    "heading": "Bluffing as the Fortune Teller",
    "items": [
     "When bluffing as the Fortune Teller, there are a few things you should keep in mind:",
     "You wake every night, including the first night, and should have information for each night you are alive. You would have pointed at two players and the Storyteller would have either nodded or shaken their head. When you reveal that you are the Fortune Teller, the good team will expect you to have a detailed explanation of every night's activities. Be prepared. Have what you are going to tell them ready.",
     "You can lie that \"these two players are not the Demon\" to exonerate your fellow evil players.",
     "The Fortune Teller can sometimes get wildly confusing information. The Recluse may register as the Demon. The Demon itself can change players to someone who was previously a Minion, even if no Scarlet Woman is in play. The 'Red Herring' can register as the Demon, making a good player look suspicious. Worry less about the exact content of your information, and the number of 'yes' results you claim to have received, and more about acting with conviction.",
     "Having noted the above point, your bluff is still increased dramatically if the information you reveal to the group is consistent. If you tell players over and over again that certain players are not the Demon, they will tend to keep those players alive. If you tell players over and over again that certain players are possibly the Demon, they will tend to kill them, but may come for you next when the game doesn't end afterwards.",
     "If a good player is being particularly troublesome, focusing all your attention on them by claiming that they are registering as the Demon to you can quickly get them killed. You can always claim that they must have been your 'Red Herring' after the fact. This strategy can be particularly devastating if you need to get a player executed, but can not do so by normal means. In particular, you can get a Saint executed or a Mayor or Soldier killed, or at least convince the good team not to trust them. Even sowing distrust about an Undertaker, Empath, or similar character can be enough to make their information questionable.",
     "Remember that Fortune Tellers may choose dead players, and may even choose themselves. Telling the group that a dead player is the Demon implies that all their information was dubious, and also (in single Minion games) that only one remaining player is evil. This misinformation, whilst seemingly innocent, can sway the game in your direction due to the extra mistrust among the living players. It is particularly effective if you make a Ravenkeeper appear to be the Demon that killed themselves at night time.",
     "If you are the Imp, you can come out publicly as the Fortune Teller and strategically die at night to make your information sound more legitimate.",
     "If you are the Scarlet Woman, you can publicly accuse your actual Demon and lead the charge for their execution. This gives characters like the Undertaker a positive read of 'Demon', solidifying your bluff.",
     "If you know of a Recluse, claim to have gotten a 'yes' on them. If you are or have spoken to a Spy, you can claim to have a 'yes' on the Recluse before they can claim their character, which makes your 'yes' look even more believable."
    ]
   }
  ]
 },
 "flowergirl": {
  "revision": 3783,
  "flavour": "\"Yesterday's violets have withered and died, but today my poppies bloom.\"",
  "ability": "\"Each night*, you learn if a Demon voted today.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Flowergirl knows if the Demon voted or not.",
     "A Demon's vote counts whether or not the nominee was executed.",
     "The Flowergirl does not detect if the Demon raised their hand for other reasons, such as when the players \"vote\" on what to order for dinner, or when the players raise their hand to exile a Traveller.",
     "If the Demon changes players after the original Demon voted but before the Flowergirl wakes to learn their information, the Flowergirl detects the original Demon.",
     "If there are two (or more!) Demons, even dead Demons, the Flowergirl detects if any of them voted. If even one Demon voted, the Flowergirl learns a \"yes\"."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each dawn, mark the Flowergirl with the DEMON NOT VOTED reminder, and remove the DEMON VOTED reminder, if any.",
     "Each day, if the Demon votes for any execution, replace the DEMON NOT VOTED reminder with the DEMON VOTED reminder.",
     "Each night except the first, wake the Flowergirl. If the Flowergirl is marked DEMON NOT VOTED, shake your head no. If the Flowergirl is marked DEMON VOTED, nod your head yes. Then, put the Flowergirl to sleep.",
     "If you forget whether the Demon voted or not, wake the Demon at night and ask by showing them the DID YOU VOTE TODAY? info token. They must answer honestly, then go to sleep."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "There was one nomination today. Lots of players voted and the player was executed, but the Demon did not vote. That night, the Flowergirl learns a \"no\".",
     "There were three nominations today. The Demon voted during the second nomination. Nobody was executed. That night, the Flowergirl learns a \"yes\".",
     "There were no nominations today. A Traveller was exiled, and all players raised their hand to support the exile. That night, the Flowergirl learns a \"no\" because supporting an exile is not voting."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Pay attention! You need to keep track of who votes each day, or your information isn't going to be very helpful. Evil players can and will lie about whether they voted or not, so you can't rely on polling the group about who voted if you forget either. Your information narrows the Demon's location down every time you receive it, so make sure it's useful.",
     "Keep an eye on who doesn't vote as much as on the players who do. Evil players are less likely to want to vote and draw your attention, but if you get a number of players voting and get a \"no\", then you know that the Demon is among those who didn't that day. Also, keep an eye out for players jumping on a bandwagon of a large voting majority—this could be the Demon trying to disguise themselves among the large number of players, limiting your information.",
     "For an execution, only half the living players' votes are required. If an execution is happening, try to convince the group to limit their votes to only what is required. This will allow you to make a clean divide between two sets of players—if you receive a \"yes\", then you know the Demon is among those asked to vote today. If \"no\", you know that the Demon is among those who didn't. Controlling voting in this way makes it easier to narrow down where the Demon is, BUT be aware that it will likely get you targeted and killed much more quickly than staying quiet and observing the votes naturally.",
     "Your power allows you to detect the Demon, so you are an extremely high-value target for the evil team to undermine and kill early. Try to form an alliance with another player you think is good and let them do the talking for you. In particular, characters like the Sage (who want the Demon to target them) will be eager to take on your role and draw the Demon's ire while you continue to collect information in the background. This can also protect you from being targeted by the Witch, Cerenovus, and Pit-Hag, all of whom can disrupt you.",
     "You share a special synergy with the Town Crier, as both of you are invested in nominations and executions. While you are keeping track of who voted, also pay special consideration to who nominates. Not only can this help out your fellow good player, but if you are controlling votes for the sake of your information, it doesn't cost you anything to give them a little extra to work with.",
     "You can detect if a Vortox is in play under rare circumstances. If all players vote, and you learn that Demon did not vote, then either a Vortox is in play (which is extremely helpful information to know), or you are drunk/poisoned (which is also very useful for the town to know!)"
    ]
   },
   {
    "heading": "Bluffing as the Flowergirl",
    "items": [
     "The information that you give each day will narrow down the possible Demon. If, on the second day, you say that one of five people is the Demon, this number may be down to 3 the next day. Do not implicate your fellow evil players if possible. Pay attention to who voted and who didn't, and get good players killed.",
     "Or, if you do implicate evil players this way, do what you can to look as evil as possible yourself. Smile when you lie. Accuse trusted players of being evil. Misremember your character. If you look evil, the players that the good team believes you are trying to kill will look good. If one of these players is the Demon, you have done well.",
     "You can direct the good team to vote in a particular way. If you suggest which players should or shouldn't vote, you can give more damning information the following day. However, since the Demon would usually kill a real Flowergirl that acted in this way, the good team will probably be wondering why you are still alive after a few days of this.",
     "If you are a Minion, get the Demon to kill you at night. Players that die this way are usually more trusted than those that die by execution.",
     "Stay silent for a few days before revealing that you are the Flowergirl. Real Flowergirls usually do this, so it makes you look more legitimate. Or, bluff as a character that doesn't disrupt the game too much for a few days, such as the Sage or the Sweetheart, then reveal that you are the Flowergirl later on.",
     "The Flowergirl is a great backup bluff, in case your first bluff falls flat. For example, you can cause a lot of chaos by bluffing as the Juggler or the Seamstress, then later in the game, claiming that you are actually the Flowergirl, and those previous characters were just bluffs you used to trick the Demon into keeping you alive.",
     "Act confused. The Flowergirl is a confusing character at times. There can be a lot of different players voting, and even real Flowergirls make mistakes remembering who did and who didn't vote, especially for several days at a time. Telling the group that you are the Flowergirl, but that you can't quite remember or can't quite figure out who the Demon is, is perfectly fine. Even giving deliberately contradictory information from day to day will often not be suspect.",
     "Flowergirls can detect if a Vortox is in play under rare circumstances. If a Vortox is in play, and you think that the good team is figuring out that a Vortox is in play, give accurate information on when the Vortox voted, so that the good players will reverse this information."
    ]
   }
  ]
 },
 "towncrier": {
  "revision": 3781,
  "flavour": "\"Hear ye! Hear ye! Witchcraft in the labyrinth! Genius savant reveals all! Town in danger! Hear Ye!\"",
  "ability": "\"Each night*, you learn if a Minion nominated today.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Town Crier knows when Minions nominate.",
     "Each night, the Town Crier learns either a \"yes\" or a \"no\".",
     "They do not learn which players are Minions or how many Minions made nominations, just whether or not any Minions made nominations today."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each dawn, mark the Town Crier with the MINIONS NOT NOMINATED reminder, and remove the MINION NOMINATED reminder, if any.",
     "Each day, if any Minion makes a nomination, replace the MINIONS NOT NOMINATED reminder with the MINION NOMINATED reminder.",
     "Each night except the first, wake the Town Crier. If the Town Crier is marked MINIONS NOT NOMINATED, shake your head no. If the Town Crier is marked MINION NOMINATED, nod your head yes. Then, put the Town Crier to sleep. Remove the MINION NOMINATED reminder, if any.",
     "If you forget whether a Minion made a nomination or not, wake each Minion at night and ask by showing them the DID YOU NOMINATE TODAY? info token. They must answer honestly, then go to sleep."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "Today, one Townsfolk player made a nomination. That night, the Town Crier learns a \"no\".",
     "Today, four players made a nomination. Two of them were Minions. Many players voted, but there was no execution. That night, the Town Crier learns a \"yes\".",
     "A Minion exiled a Traveller. That night, the Town Crier learns a \"no\" because calling for an exile is not a nomination."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Pay attention to who is doing the nominating! This seems obvious, but your information only matters if you know who nominated to correspond with the info you get each night. Evil players will definitely lie to you if you rely on the town to remember on your behalf, and there's a lot of info flying around in general, which can lead to good players simply forgetting after a few days.",
     "Get different people to nominate each day. You become more powerful the more people you detect over the course of the game.",
     "Unlike the Fortune Teller, getting a \"no\" doesn't tell you very much. A \"no\" might still be a Demon whom you very much want to execute. Value your \"yes\" instead—this tells you that you have definitively got a Minion, and you can work on getting them neutralized or executed.",
     "Beware the Witch! They want nominations as much as you do, since it increases their chance of killing players. Try to guess who the Witch may have chosen (e.g., players who are playing very aggressively or have already nominated a lot), and encourage different players to be the ones to nominate instead.",
     "If you are faced with an Evil Twin, you can get just one of them to nominate and get a read on which one is actually the Minion! Just be sure to combine your information with other Townsfolk and rule out dangers like the Vortox or your ability malfunctioning; getting the wrong Twin is a game over!",
     "You have a special synergy with the Flowergirl, who also has a vested interest in nominations and executions. While trying to get nominations, it can also help to pay attention to who is voting and when—it doesn't cost anything extra to help out your fellow good player, and it helps them avoid the risk of coming out to try and curry those votes themselves and exposing themselves to the Demon.",
     "If you learn that a particular player is a Minion early in the game, it is best to execute them. If you learn that a particular player is a Minion late in the game, then you may want to keep them alive, whilst you execute other players. After all, the aim of the game is to execute the Demon, not Minions."
    ]
   },
   {
    "heading": "Bluffing as the Town Crier",
    "items": [
     "Use your ability to control who nominates, and where those nominations go! The good team will be hungry for your information and the chance to prove they are not a Minion, and you can use this to request people nominate and target certain players. This is especially potent if you have a Witch, since you can pressure someone into nominating... and then they die. (Note: They will not be very happy with you if you choose to pull this.)",
     "Give contrary information to help your teammates look good, and good players look evil. If a Minion nominated, say they didn't. If a Minion did not nominate, say they did. Simple.",
     "In the later game, make your fellow Minions look evil by claiming (correctly!) that they are Minions. This makes you look great, because you're outing a dangerous evil player—the good team will be much more likely to trust you. The later you do this, the less chance they have of actually executing your fellow evil player too.",
     "On the final day (or close to it), implicate the Demon as a Minion. If they believe you, the good team will not want to waste a precious execution on them when the \"real\" Demon is still lurking out there somewhere. Be careful not to do this too early, though, or they might just execute them to be on the safe side!",
     "Have you got an Evil Twin? Tell the group that the Good Twin registered for your ability! While they'll probably be very cautious to execute, this can be the first step to a smear campaign that could lead you to an unexpected victory.",
     "Once all Minions are dead, don't accuse good players of being Minions. In Sects & Violets, Minions act in a public way, such as the Pit-Hag changing people's characters, or the Witch killing people who nominate. If good has an excellent reason to suspect that all Minions are dead due to the lack of visible game effects, then they will look with suspicion at any Town Crier who keeps claiming that a Minion is still alive."
    ]
   }
  ]
 },
 "oracle": {
  "revision": 3779,
  "flavour": "\"Only the chosen may gaze beyond the veil. The dead are restless, and they point in silence toward the icy north.\"",
  "ability": "\"Each night*, you learn how many dead players are evil.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Oracle knows how many dead players are evil.",
     "Because the Oracle acts after the Demon attacks each night, the Oracle's info refers to the players that are dead when dawn breaks and all players open their eyes.",
     "The Oracle detects dead Minions and Demons, but also any other players that are evil, such as evil Travellers, or Townsfolk and Outsiders that have been turned evil.",
     "When counting the number of dead players, remember to count Townsfolk and Outsider tokens that are upside-down, which means their alignment is the opposite of what is printed."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Oracle. Show fingers (0, 1, 2, etc.) equaling the number of dead evil players. Then, put the Oracle to sleep."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "During the first day, the Flowergirl is executed. That night, the Demon kills the Juggler. The Oracle wakes and learns a \"0\" because all dead players are good.",
     "Halfway through the game, seven players are dead. Five of them are good and two of them are evil. During the day, an evil Traveller is Exiled. That night, the Demon kills one of their Minions. The Oracle wakes and learns a \"4\" because four dead players are evil."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "So long as you are getting a \"0\", you can trust that all the dead players are good, and can therefore work with them and use their information.",
     "The moment you get a \"1\" or more, an evil player has entered the realm of the dead, and you should now be very careful about who you speak to. Outsource your suspicions to the dead—they'll be incentivised to prove themselves good and can do a lot of the work of accusations for you.",
     "Most players who die at night will be good players; evil players want to stay alive as long as possible, so the Demon will be focusing their kill on good player threats. If you suddenly start getting a read on an evil player, you should start your suspicions with the most recent executee.",
     "The Fang Gu and the Vigormortis are both Demons that you can detect when they move around the town. The Fang Gu will cause unexpected jumps in the evil count if they hit an outsider and jump between players, while the Vigormortis will probably take out a Minion (or two!) close to the beginning of the game to ensure their ability stays active. If you're noticing either of these trends, check for other tells of these Demons (e.g., increased Outsider count, Minion abilities activating despite only a few alive players remaining). If you can confirm one of them is in play, you know it isn't Vortox and can start forming a strategy for victory!",
     "Feel free to come out early or late in the game—you receive valuable information the entire day, so even your first piece of info alone can give the good team a lot to work with. You might be able to make a deduction or two based on when you die—an early Oracle death could indicate a spooked Vigormortis, OR that someone evil recently was executed and they don't want you to know."
    ]
   },
   {
    "heading": "Bluffing as the Oracle",
    "items": [
     "Tell the group that 1 (or more!) dead players are evil, when all dead players are good. This will make the dead players untrustworthy, which means the good team is likely to disregard their information. If you do this when only one Minion is in play, it helps if that Minion ceases to use their ability in a noticeable way, so that it appears that the Minion is dead. For example, if all players know that a Witch is in play because a player has died from nominating, then making sure the Witch curses themselves each night removes the possibility of another player dying due to the Witch curse and revealing that the Witch is still alive, which therefore weakens your claim that a dead player is evil.",
     "If an evil player is dead, tell the group that all dead players are good. This makes your dead, evil friend look like an angel, and any misinformation they are spreading will more likely be trusted.",
     "Increase your numbers gradually. It is very unusual for the good team to be killing an evil player every day, so if you claim that your information was a \"1\" on the second night, a \"2\" on the third night, and a \"3\" on the fourth night, then it looks suspicious. It is usually more believable to say that you learnt a \"0\" on the second night, a \"1\" on the third night, a \"1\" on the fourth night, a \"1\" on the fifth night, a \"2\" on the sixth night etc.",
     "If a different Demon is in play, you can make it look like a Vigormortis, or Fang Gu is the actual Demon. Coming out with an unexpected increase in evil dead at a time nobody is suspicious can throw shade that a Minion was just killed by the Vigormortis. Similarly, if an evil player claims to be an Outsider, you can suddenly give a number higher than normal—this can make it look like a Fang Gu has tried to attack an Outsider and died. Both of these strategies are risky in the long term but can cause a lot of confusion in the short term.",
     "If players are suspicious of a particular good player, and that good player is executed, that is the perfect time to increase your false information by 1. This confirms the good teams suspicions that the good player was actually evil, and that their day's work was worth it. Suckers."
    ]
   }
  ]
 },
 "undertaker": {
  "revision": 3202,
  "flavour": "\"Hmmm....what have we here? The left boot is worn down to the heel, with flint shavings under the tongue. This is the garb of a military man.\"",
  "ability": "\"Each night*, you learn which character died by execution today.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Undertaker learns which character was executed today.",
     "The player must have died from execution for the Undertaker to learn who they are. Deaths during the day for other reasons, such as the Gunslinger choosing a player to kill, or the exile of a Traveller, do not count.",
     "The Undertaker wakes each night except the first, as there have been no executions yet.",
     "If nobody died today, the Undertaker learns nothing. The Storyteller either does not wake the Undertaker at night, or wakes them but does not show a token.",
     "If the Drunk is executed, the Undertaker is shown the Drunk character token, not the token for the Townsfolk that the Drunk player thought they were."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If a player dies by execution, put the Undertaker's DIED TODAY reminder token by the dead player's character token.",
     "Each night except the first, if any player died by execution today, wake the Undertaker. Show the character token marked DIED TODAY to the Undertaker. Put the Undertaker to sleep. Remove the Undertaker's reminder token when convenient.",
     "In TROUBLE BREWING, there can only be one execution per day, and every execution causes a player to die. In other editions, there may be more than one execution per day (in which case the Storyteller chooses which character to show the Undertaker) or the execution does not cause a death (in which case the Undertaker learns nothing)."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Mayor is executed today. That night, the Undertaker is shown the Mayor token.",
     "The Drunk, who thinks they are the Virgin, is executed today. The Undertaker is shown the Drunk token, because the Undertaker learns the actual character of the player, not the character that the player thinks they are.",
     "The Spy is executed. Two Travellers are exiled. That night, the Undertaker is shown the Butler token, because the Spy is registering as the Butler, and because the exiles are not executions.",
     "Nobody was executed today. That night, the Undertaker does not wake."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The more players that are executed, the more information you get. It's to your benefit to facilitate as many executions as you can. The good team's main method for killing evil players is execution as they are far less likely to die at night, so every execution is a chance to hit the Demon. If you don't, you'll at least arrive on the final day knowing a lot more about your fellow players and their roles.",
     "You do not learn the identity of Travellers; they are exiled, not executed. The only exception to this is the Scapegoat, since they are explicitly executed by their character ability. However, you do not learn their alignment, only their character.",
     "Executing someone when you don't know their identity can lend credence to your claim as the Undertaker. Alternatively, executing someone who has come out and is claiming a particular character allows you to confirm their story, as you will learn what character they are. Both are great ways to build trust with your fellow good team members.",
     "Good candidates for early executions are characters like the Washerwoman and the Librarian, as confirming their identity allows you to also confirm other good players. Executing the Investigator or Chef doesn't confirm any other players, but still does mean you can trust their powerful information and perhaps quickly execute the troublesome Poisoner.",
     "Executing a character like the Fortune Teller may mean they don't get any more information, but you can confirm them and everything they've said up until that point. If they die during the night, they can no longer be confirmed.",
     "Coming out early opens you up to risks of death or poisoning. Waiting to reveal your information until a critical moment can maximise the amount of information you receive. Make sure to come out before the end of the game!",
     "Coming out as soon as possible is a good choice if you've learned something critical, such as the identity of the Demon. If you are shown that the executed player was the Imp, it is very likely that a Scarlet Woman just took over as the Demon!",
     "If an executed player is the Drunk, you will see the Drunk character token, not the Townsfolk they thought they were.",
     "If you see that a player is a good character, you can trust them, and claim what you are to them. Then, when you eventually reveal yourself as the Undertaker, the executed players will be able to back you up.",
     "If you see an evil character token, it is typically unwise to be truthful with the player who was just executed. You may still want to claim to be the Undertaker and pretend to back up their bluff, so that the Imp and Poisoner might avoid you in future nights.",
     "A player who dies because of the Virgin is considered executed and will react to your ability, so you will learn who they are that night.",
     "Beware the Spy and the Recluse! They will likely register to you as good and evil characters respectively, as their abilities continue to function even when they are dead."
    ]
   },
   {
    "heading": "Bluffing as the Undertaker",
    "items": [
     "When bluffing as the Undertaker, there are a few things you should keep in mind:",
     "Each night, apart from the first night, the Storyteller would have woken you up and shown you the character token of the player who was executed yesterday.",
     "A good Undertaker may very well wait a few days before revealing that they are the Undertaker. Feel free to stay quiet for a while, or even claim to be a different character at first, to seem like an Undertaker bluffing as something else.",
     "You can make yourself look good by confirming that good players are who they say they are. For this strategy to be successful you will need to find out who they are beforehand. If you are the Spy, or have access to a Spy, then you can be more convincing in this due to your complete knowledge of everybody's characters.",
     "You can make key players look evil by claiming that they are Minions, or even the Demon, if they are executed. This is risky, as the player in question will know that you are probably evil, but potentially game winning, as the rest of the group won't know that you are lying. Since most of the time more good players will be getting executed than evil players, use this technique sparingly. If you find that you aren't believed, you can always claim to be the Drunk or poisoned.",
     "If another Evil player dies by execution, you can safely claim that they are either a good or evil character. If you claim that they are a good character, both of you confirm each other's stories, so you both look more trustworthy. If you claim that they are an evil character, they should (hopefully) act a little more evil, and publicly subtly imply that they are, in fact, evil, making you appear to be the real Undertaker.",
     "A good way to undermine an executed Townsfolk character is to claim you saw the Drunk token for them instead. If the group believes you (and especially if the executed player believes you), then the group will assume that any information they received was unreliable. If you don't know which character a player is, claiming that they are the Drunk is a good way to hide this fact."
    ]
   }
  ]
 },
 "innkeeper": {
  "revision": 3832,
  "flavour": "\"Come inside, fair traveller, and rest your weary bones. Drink and be merry, for the legions of the Dark One shall not harass thee tonight.\"",
  "ability": "\"Each night*, choose 2 players: they can't die tonight, but 1 is drunk until dusk.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Innkeeper protects people from death at night, but somebody gets drunk in the process.",
     "The Innkeeper, like the Monk, makes players safe from being killed by the Demon. They are also safe from death caused by Outsiders, Minions, Townsfolk, and Travellers.",
     "The Innkeeper only protects players at night, not the day.",
     "One of the two players that the Innkeeper chooses becomes drunk for tonight and the next day. This player may be good or evil, but will almost always be good, depending how your game is going. An Innkeeper that chooses themself might become drunk, which means they have no ability and may die tonight—and the other player they chose to protect isn’t safe either."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Innkeeper. They point at any two players. Put the Innkeeper to sleep. Mark the two chosen players with SAFE reminders. One of the chosen players becomes drunk—mark them with the DRUNK reminder. The players marked SAFE cannot die tonight.",
     "At dawn, remove the SAFE reminders.",
     "At dusk, remove the DRUNK reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Innkeeper protects the Fool and the Chambermaid. The Storyteller chooses that the Fool becomes drunk. Tomorrow, when the Fool is executed, they die, even though they hadn't used their ability yet.",
     "The Innkeeper protects the Assassin and the Po. The Storyteller chooses that the Assassin becomes drunk. Later that night, the Assassin uses their ability, but nothing happens.",
     "The Innkeeper protects themself and the Pacifist. The Storyteller chooses that the Innkeeper becomes drunk. The Pacifist is attacked by the Demon tonight and dies."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Your ability is powerful and when used effectively you can stall the evil team and keep your fellow good team safe. The price of your ability is steep, however—anyone protected by you becomes unreliable as they may be drunk for the night that they survive. Coordinating with your fellow good players to find ideal targets to protect is absolutely vital—some characters (such as the Pacifist and the Exorcist) become stronger the longer they survive, and you can enable that.",
     "Be mindful of the drunkenness your ability causes! Don't protect people who need to receive reliable information or use their ability with any sort of guarantee that night. If you know for example that a Courtier is about to use their ability, you protecting them may cause them to become drunk and waste their powerful ability!",
     "Protect different people than who you publicly claim to be protecting. If the evil team believes what you are saying, they will not want to waste time targeting players who can't be killed. Meanwhile, you secretly protect other players that are potential victims, hopefully blocking the evil team from a necessary kill.",
     "It can seem like a good idea to protect yourself using your ability, but this is generally not recommended—it is likely that the Storyteller will choose to make you drunk by your own ability, completely negating your protection and making both you and the other player vulnerable.",
     "If you think you know at least 2 evil players, select them both! Guarding them from death isn't ideal, but it does mean that one of them will be drunk that night. If you manage to get your hands on the Demon or a potent Minion like the Assassin or the Devil's Advocate, you're cutting off evil abilities at source! If you miss, though, you can almost guarantee that whichever player is good will be drunk."
    ]
   },
   {
    "heading": "Bluffing as the Innkeeper",
    "items": [
     "If you are the Demon, kill different players, not the ones you claim to protect. If you claim to have protected the Chambermaid during the night and the Chambermaid is dead in the morning, then you have some explaining to do. If you are the Demon, or if you are a Minion that can coordinate with the Demon, you can attack players different to the ones you claim to protect.",
     "If your fellow evil players have bluffs that aren't working too well, claim to have protected them. This will make one or both of them look like they may be drunk, which gives them an excuse for the malfunctioning of their ability, whilst also providing an extra reason why they are still alive.",
     "If good players are being being particularly troublesome, claim to protect them. The imagined possibility that they are drunk can throw enough doubt and confusion into the mix to effectively nullify their ability.",
     "To gain good team's trust, whilst also being a massive pain in the ass, privately tell people that you are the Innkeeper. Good players will often want to reveal their identity to the Innkeeper so as to either gain the Innkeeper's protection (if they are a character that wants to live at all costs) or to make sure that the Innkeeper never ever picks them (because they need be sober to use their ability). Knowing which players are which characters helps you directly, because you know who to kill, but it also makes those players trust you more.",
     "Have a backup bluff prepared in case it gets far too suspicious that you're still alive in the late game. It is rare, but not impossible for an Innkeeper to survive to the late game. Having a good reason to have been \"lying\", such as claiming to have been the Fool all along, can be helpful. Characters such as the Fool, Sailor, Goon, or a player sitting next to a Tea Lady all have good reasons to lie about who they are to attract a Demon's attention, and the Innkeeper is a particularly juicy target for the Demon."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Leviathan If the Leviathan nominates and executes an Innkeeper-protected player, good wins.",
     "Riot If Riot nominates and executes an Innkeeper-protected player, good wins."
    ]
   }
  ]
 },
 "monk": {
  "revision": 3257,
  "flavour": "\"'Tis an ill and deathly wind that blows tonight. Come, my brother, take shelter in the abbey while the storm rages. By my word, or by my life, you will be safe.\"",
  "ability": "\"Each night*, choose a player (not yourself): they are safe from the Demon tonight.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Monk protects others from the Demon.",
     "Each night except the first, the Monk may choose to protect any player except themself.",
     "If the Demon attacks a player who has been protected by the Monk, then that player does not die. The Demon does not get to attack another player—there is simply no death tonight.",
     "The Monk does not protect against the Demon nominating and executing someone."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Monk. The Monk points at any player except themself. (If the Monk points at themself, shake your head no and prompt them to point at another player.) Put the Monk to sleep. Put the Monk's SAFE reminder token by the chosen player's character token.",
     "If the Demon attacks the player marked SAFE, the player remains alive. (Do not mark them with the Demon's DEAD reminder token or add a shroud as you normally would.) At dawn, declare that no one died at night. (Do not say why.)",
     "At dawn, remove the SAFE reminder token.",
     "In other editions, Demons may have abilities other than killing. The Monk's protection also prevents all other harmful effects of the Demon's ability, such as poisoning or turning the protected player evil."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Monk protects the Fortune Teller. The Imp attacks the Fortune Teller. Nobody dies tonight.",
     "The Monk protects the Mayor, and the Imp attacks the Mayor. The Mayor's \"another player dies\" ability does not trigger, because the Mayor is safe from the Imp. Nobody dies tonight.",
     "The Monk protects the Imp . The Imp chooses to kill themself tonight, but nothing happens. The Imp stays alive and a new Imp is not created."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Your goal is to keep valuable good players alive and stall the Demon's mayhem. Try to predict who the Demon may target each night based on the available information in the game and how the players are acting. Every Demon is different, and figuring out the methodology of yours can enable you to save more than one player.",
     "Don't try to predict what the Demon will do. Instead, talk to your fellow players and find someone to keep alive at all costs. Valuable characters, such as the Fortune Teller or Empath, or players that you trust, such as a confirmed Virgin can survive for entire games under your protection.",
     "If you find a Slayer or a Virgin, you can convince them not to use their ability right away, since you can protect them. This will enable them to use their once per game abilities later, when more information is on the table.",
     "You are the only player that you cannot protect, and if you thwart the Demon, they are probably going to want to identify and kill you, so try to avoid the Demon's attention. You can do this by bluffing as a low priority target for the Demon like the Chef, or an undesirable one like the Ravenkeeper or Soldier.",
     "Coming out publicly as the Monk can let you coordinate with the good team, finding the best choice for your protection that night. Even if you die, you are protecting the town; the night the Demon had to spend killing you was a night the Demon wasn't killing your Undertaker or Virgin. Beware of the Poisoner if you take this route! They can disable you and let the demon kill freely.",
     "If you successfully protect someone at night, you can be reasonably certain that they are good, since the Demon wanted them dead. The only exception is the Imp, who has the special ability to die and pass their Demonhood onto one of their Minions, but the chances of this are slim.",
     "If you suspect that someone is the Imp and about to kill themselves to move the Demon, you can deliberately protect them, preventing them from doing so.",
     "Misdirect the Demon about who you are going to protect. You can do this publicly or by privately whispering to select players. If the Demon believes you are guarding the Fortune Teller, they may not target them, leaving you free to provide your actual protection to someone else. Keeping the evil team guessing is a good way to spread your 'protection' among multiple players. Be aware, though, that if the player that you say you're going to protect dies, it might make you look evil, so consider confiding in them that they won't actually be protected.",
     "If you wake up and nobody is dead, you might not have protected anyone. The Demon may have attacked a Soldier.",
     "If you think you've successfully protected your target, ask them to bluff as the Soldier. This will cause the Demon to think they are not worth targeting again, and mask your existence for another night."
    ]
   },
   {
    "heading": "Bluffing as the Monk",
    "items": [
     "When bluffing as the Monk, there are a few things you should keep in mind:",
     "The Storyteller would have woken you on nights that the Imp wakes - every night except the first - and you would have pointed to a player.",
     "Your choice for who you 'protect' should have some logic behind it. If a publicly revealed Fortune Teller dies on your watch, that can be a big clue that you are not who you say you are. However, if you tell the group that you don't believe that the Fortune Teller is telling the truth, and that you instead protected a player that has privately revealed that they are the Empath to you, your choices seem much more reasonable. You can come up with all sorts of reasons about why you protected player A instead of player B, particularly if you prepare what you are going to say beforehand.",
     "The Demon can choose to pick a dead player instead of an alive player at night. If you are claiming to be the Monk, getting the Demon to do this supports your bluff. When nobody dies at night, all players will want to know why. This also means that the player you claimed to have protected from the Demon will look more trustworthy, since the Demon almost always attacks good players. The player that you claim to protect is likely to be seen by other players as the same alignment as you, so you can either ingratiate yourself by claiming to have picked a good player, or back up the Demon by saying you picked them.",
     "The Monk usually operates in secret, not revealing who they are to the group until they have successfully protected a player from death. You can use this secrecy as an excuse to talk to many players in private, either spreading lies to the good players, or coordinating with your evil team mates. If anybody asks why you are being so secretive, the players that believe you are the Monk will come to your defense.",
     "If you are still alive on the final day, and a player has died each night this game, the good players will probably be convinced that you are either a particularly inept Monk, or just evil. If you are a Minion, this can be quite helpful, since the good players will want to execute you, ending the game with an evil victory.",
     "You can draw attention to yourself as a Minion by claiming to have protected the player who died last night. There are legitimate reasons why it might have happened - you could be the Drunk or poisoned, but providing such an outlandish topic of discussion distracts from the information that the Fortune Teller has pointing directly at your Demon."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Leviathan If the Leviathan nominates and executes the Monk-protected player, good wins.",
     "Riot If Riot nominates and executes the Monk-protected player, good wins."
    ]
   }
  ]
 },
 "gambler": {
  "revision": 3830,
  "flavour": "\"Heads, I win. Tails, you lose.\"",
  "ability": "\"Each night*, choose a player & guess their character: if you guess wrong, you die.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Gambler can guess who is who... but pays the ultimate price if they guess wrong.",
     "Each night except the first, the Gambler chooses a player and guesses their character by pointing to its icon on the character sheet. If the guess is correct, nothing happens. If the guess is incorrect, the Gambler dies.",
     "The Gambler does not learn from the Storyteller whether their guess is correct or incorrect.",
     "The Gambler may choose any player, dead or alive, even themself."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Gambler. They point at any player, then point at any character icon on their character sheet. Put the Gambler to sleep. If the chosen player is a different character from the chosen character icon, the Gambler dies—mark them with the DEAD reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Gambler points to the Minstrel player, then to the Minstrel icon. This guess is correct, so the Gambler remains alive, but the Gambler is killed by the Demon tonight anyway.",
     "The Devil's Advocate is bluffing as the Pacifist. That night, the Gambler points to the Devil's Advocate player, then to the Pacifist icon. This guess is wrong, so the Gambler dies."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Gambler is a high risk, high reward character. You get reliable information that can't be easily tainted, but you put your life on the line to do it. What a thrill!",
     "Probably one of the strongest uses of your ability is to confirm other good players. Backing up the claims of a couple of players and their characters will go a long way to building trust, and there's really no bad option to confirm: knowing for certain that a Pacifist is in play can be just as useful as knowing that a Chambermaid is who they say they are.",
     "Choose the good players you most want to know about. The nature of your ability means that you're not the most likely to survive until final day, so try to maximize your chances of getting useful information before your luck runs out. This can mean taking a gamble on trusting one player for the sake of confirming a powerful role like the Exorcist or Courtier, giving the good team an ace in the hole at a critical moment later.",
     "There's a difference between taking a well reasoned gamble and throwing caution to the wind entirely and leaving it all up to Lady Luck. Using your ability to try and guess evil characters can be like this. Even if you have very strong suspicions that someone is evil, you still have to guess if they are a Minion or a Demon, and then you have four options in each category! The odds are not really in your favor. With that said... get it right, and you've hit the jackpot.",
     "Deliberately die to prove you are the Gambler. This can seem counter-intuitive, but if you have a few nights of confirming players and you want to dispel any suspicions of your reliability, predict your own death (preferably in private to someone you trust), and then that night, choose wrong. Dying in this way makes it very likely you are who you claim, and can be trusted.",
     "If you don't have any idea who to guess, you can guess yourself. Since you know for certain you are the Gambler, your ability will definitely not kill you that night, guaranteeing that you aren't responsible for your death. This is also useful if you suspect that you may be targeted by a wily Demon or Assassin in the night—if you choose yourself and still die, there's no ambiguity about the fact that you were targeted!"
    ]
   },
   {
    "heading": "Bluffing as the Gambler",
    "items": [
     "Help your fellow evil players by claiming to have guessed their character correctly, and that they are the good character that they are claiming to be. If you can convince the group that you are indeed the Gambler, you can convince the group that the Po that is claiming to be the Tea Lady is actually the Tea Lady, and you have the advantage.",
     "If you back up good players by confirming that their characters are what they say, that makes you look good too. Players tend to trust players who trust them. However, since you are not putting any extra misinformation into the mix, good may be able to figure out who is evil.",
     "It is riskier, but saying that you have chosen a good player, guessed their character, and died because you guessed their character wrong, heavily implies that they are evil. If you intend to guess a good player's character, and claim that they are evil, you will need to coordinate with the Demon so that you die tonight. After all, when a real Gambler guesses incorrectly, they die.",
     "If you unexpectedly die at night, you can use that as evidence that you are the Gambler. Make sure that your \"information\" is as disruptive to the good team as possible.",
     "It is usually wisest to play it safe after a few nights of gambling. Guess 2 or 3 characters, spread some misinformation, then claim to be guessing yourself each night after that. Most Gamblers who continue pushing their luck night after night die fairly quickly, so when the late game arrives, you will want a believable excuse as to why you are still alive."
    ]
   }
  ]
 },
 "exorcist": {
  "revision": 3834,
  "flavour": "\"We cast you out, every unclean spirit, every satanic power, every onslaught of the infernal adversary, every legion, every diabolical group and sect, in the name and by the power of Our Lord Jesus Christ. We command you, begone and fly far from the Church of God, from the souls made by God in His image and redeemed by the precious blood of the divine Lamb.\"",
  "ability": "\"Each night*, choose a player (different to last night): the Demon, if chosen, learns who you are then doesn't wake tonight.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Exorcist prevents the Demon from waking to attack.",
     "Each night, the Exorcist chooses a player. If they choose a player who is not the Demon, the Demon may still attack. If they choose the Demon, the Demon does not wake tonight, so does not choose players to attack tonight. The Demon learns that they cannot attack and who the Exorcist is.",
     "Any other Demon abilities still function—such as the Zombuul staying alive if killed, the Pukka killing a player they attacked on a previous night, or the Shabaloth regurgitating a player.",
     "The Exorcist may not choose the same player two nights in a row."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Exorcist. They point at any player. Mark the chosen player's character token with the CHOSEN reminder. Put the Exorcist to sleep.",
     "If the Exorcist chose the Demon, wake the Demon. Show them the THIS CHARACTER SELECTED YOU info token and the Exorcist token, then point at the Exorcist player. Put the Demon to sleep. Later tonight, do not wake the Demon.",
     "A Demon chosen by the Exorcist will not wake to use their Demon ability, but will still wake if they need to due to other characters' abilities. This may be relevant if using the Exorcist with characters from other editions."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Exorcist chooses the Shabaloth. The Shabaloth does not kill tonight. At dawn, the Storyteller declares that nobody died that night.",
     "The Exorcist chooses the Pukka. The Pukka does not wake to attack tonight, but a player still dies because of the Pukka's attack during the previous night.",
     "The Po chooses to attack no one. The next night, the Exorcist chooses the Po. The Po does not wake to act tonight. The next night, the Exorcist chooses the Assassin. The Assassin can still attack tonight, and the Po chooses three players to attack, because the Po's last choice was no one."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "If you choose a player at night, and there are no deaths that night, you may have found the Demon! Either tell the group publicly who you are and who you have chosen the following day, so that the group can know what you know, or wait for a night or two and choose the same player again, just to be sure. Sometimes, no deaths can occur at night for other reasons, but if you choose the same player multiple times, and each time there is no death at night, you can be fairly certain that you have found the Demon.",
     "If a player dies at night, choose a different player on all following nights. You have probably chosen a non-Demon player, so you don't need to choose them again unless you suspect the player died at night for another reason (such as an Assassin or Gossip killing).",
     "As the game progresses, talk to the group and investigate which characters are in play, and how they are acting. There are many reasons that deaths may occur at night, even if you removed the Demon's ability to kill. There are also many reasons that no death occurred at night, even if you chose a non-Demon player. The Po hid in an alley and didn't act, the Gambler accidentally killed themselves in a particularly high stakes poker game, the Gossip let a juicy secret slip and it led to a death, the Tinker blew themselves up, the Tea Lady's special blend gave an Outsider the fortitude to survive the night, the Innkeeper kept the Demon's victim safe in the Inn, the Fool avoided the Godfather's hit squad etc.",
     "As the Exorcist, you are often weak in the early game, but gain power exponentially as the game progresses—because not only do you learn which players are not the Demon, there are fewer and fewer players alive to choose from. It is usually best to not reveal that you are the Exorcist until after a few days have passed and you have some solid information. If you reveal too early, and you haven't found the Demon yet, you can safely assume that you are the Demon's number one target. Either stay silent, or bluff as a character that the Demon does not want to kill, such as the Sailor, Fool or Goon.",
     "If you suspect that a Zombuul is in play, feel free to pick dead players. If there was no death during the day, and you exorcise a dead player that night, no death almost certainly means that you have found a Zombuul.",
     "Once you have successfully chosen the Demon, the Demon will know who you are. From this point onward, look for who is trying to kill you. The Demon and their Minions will be doing everything that they can to get you executed, because if you die at night immediately after you have found the Demon, the Demon has revealed who they are.",
     "Each day, if you have come out publicly as the Exorcist, you can effectively convince the group to find out 2 players that are not the Demon. If 2 players in particular are suspicious, you can execute one and promise to exorcise the other."
    ]
   },
   {
    "heading": "Bluffing as the Exorcist",
    "items": [
     "Don't reveal who you are immediately! A real Exorcist has every reason to want to hide their identity from the evil players lurking—they are a prime candidate to get picked off by someone like the Assassin. Good players will start to find it suspect if you reveal early and then go on to survive for quite a while.",
     "Use your role to talk to people in private. The Exorcist is similar to the Slayer in that they have very little information themselves, and must rely on the Townsfolk to help them make the correct decision. Good players you reveal to will be incentivized to help you, allowing you to guide information away from your fellow evil team. This also gives you an excellent reason to be whispering to your Minions or Demon in private—communicate your role to the right people early and good players may even defend your suspicious behavior to the group!",
     "If a night goes by and no death occurs, you can (and should!) claim to have chosen a good player with your ability. You can use this to encourage the town to distrust and eventually kill them, aiming for troublesome players with abilities that are hindering the evil team (such as the Tea Lady and the Pacifist).",
     "Deliberately don't kill (or ask your Demon not to kill) in order to double down on a bluff that you have successfully blocked the Demon. The lack of deaths will make that player even more suspicious, allowing you to sit back and do the town's work for you. This is especially effective when comboed with a Demon like the Po (who can choose not to kill right away)—the evil team can 'charge up' for a night of unbridled murder and debauchery, eliminating a chunk of the good team shortly after they believe they are safe and secure.",
     "On at least one night when there is a death that can be likely tied back to the Demon, claim that you chose the Demon with your ability. If the other players believe you, then you have 'proven' that your Demon could not have acted that night, thus exonerating them of guilt!",
     "Listen for which characters alter the kill count, you can kill or not kill and still claim you have successfully blocked the Demon as the Exorcist. For example, if you have an active Gossip, you can argue whatever statement they made was true and therefore was responsible for the death instead of the Demon. You could also argue for the existence of an Assassin or a Godfather depending on who died and when.",
     "Nothing is ever a sure thing in Bad Moon Rising, but should the good team ever be narrowing down dangerously close to your Demon, you can use the Exorcist to give them some survivability for an extra day or so by offering to 'block' them. This is especially effective if the group is wavering between a couple of people—encourage them to kill the innocent player while you exorcise the Demon, giving the good team a foolproof way to handle both their suspects... if only you were telling the truth. (Be warned, though—this trick will be exposed pretty quickly once the night passes and the Demon has killed again! Time it carefully.)"
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Leviathan If the Leviathan nominates and executes the Exorcist-chosen player, good wins.",
     "Riot If Riot nominates and executes the Exorcist-chosen player, good wins.",
     "Yaggababble If the Exorcist chooses the Yaggababble, the Yaggababble does not kill tonight."
    ]
   }
  ]
 },
 "gossip": {
  "revision": 3818,
  "flavour": "\"Blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah. Blah.\"",
  "ability": "\"Each day, you may make a public statement. Tonight, if it was true, a player dies.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Gossip deliberately speaks lies, in the hope of uncovering the truth.",
     "Each day, the Gossip may make a public statement. If this statement is true, the Storyteller kills a player that night. If it is false, then no players die due to the Gossip.",
     "Mumbled words, whispers, statements the Storyteller doesn't know are true or false, or statements that someone cannot hear don't count. Like the Slayer's ability, the Storyteller and every player must be able to hear and understand the Gossip and be aware that the Gossip is using their ability in order for the Storyteller to judge what happens next.",
     "If the Gossip made a true statement during the day while drunk or poisoned, but is sober and healthy when their ability triggers that night, the Storyteller still kills a player."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each day, if the Gossip makes a definite, true public statement, put the Gossip's DEAD reminder in the center of the left side of the Grimoire as a reminder to yourself to place it tonight.",
     "Each night except the first, if the Gossip made a definite, true public statement today, you choose any player. The chosen player dies—mark them with the DEAD reminder.",
     "When choosing a player to die due to the Gossip ability, we recommend that you choose a character that will actually die, not one protected from death by an ability (like the Fool or Tea Lady). The Gossip gains knowledge when their statement caused a death. This is more helpful to the good team, and more fun for everyone."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "During the day, the Gossip says, \"I am the Gossip. My public statement is: The Demon is wearing a hat.\" The Demon is not wearing a hat. That night, nobody dies due to the Gossip's ability.",
     "The Gossip neighbors a good Traveller and the Pacifist. During the day, the drunk Gossip says, \"Both my neighbors are good.\" At dusk, the drunk Gossip becomes sober. That night, the Chambermaid dies.",
     "During the day, the Gossip makes a true statement. That night, the Gossip is killed by the Demon. They lose their ability, so their statement does not kill anyone tonight."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Get over your fear of death! A lot of Gossips will be tentative about using their ability, since they're worried about causing a death accidentally. While it's true you should be cautious with any ability that could cause death, the potential gain in information more than makes up for the risk. Use your ability every day!",
     "Similar to the Artist in Sects & Violets, you are an extremely flexible and versatile information gatherer. Since you can make literally any statement you like about anything, you can cover gaps in the good team, back up other players' information, or ask that one question that everyone desperately wants to know but have no way to find out! Take full advantage of this and the good team will be thanking you.",
     "Be precise with your statements! A vague statement that could be true OR false (e.g. \"The Demon made someone look evil yesterday.\") won't be helpful to you when you're trying to figure out if someone died as a result of your ability. Instead, aim for binary statements that are definitely true or false (e.g., \"The Demon nominated yesterday.\")",
     "Deliberately say statements that you believe are false. This reduces the risk that you will kill a player, but still allow you to gain information. If nobody dies (or at least, you don't think anyone died because of you), then you can reverse your statement to get the truth! For example, if you say \"The Chambermaid is not in play\" because you believe another player is the Chambermaid and no deaths occur, you can trust their claim!",
     "Deliberately say true statements! This can be advantageous for two reasons. One, if someone dies because of you, it'll be hard to deny you're the Gossip (providing you can trace that death back to you and not one of the many other causes). This will be less effective in a game with a multi-kill Demon like the Shabaloth or Po. Two, if someone dies as a result of your ability, then you can be very confident that the statement was true (deliberately saying false statements does not account for your ability malfunctioning, so if you suspect that could be the case, this is the way to confirm it!)",
     "Be wary of the game state and time what kind of statements you say. If it's late enough in the game, an extra death at night could be all the evil team needs to squeeze out a victory. As the amount of living players runs low, try to avoid saying anything that could cause an extra death, just to be on the safe side.",
     "Not sure what sort of statements you can make? Here's some examples!",
     "\"The Demon is a Zombuul.\"",
     "\"Steven is evil.\"",
     "\"Two evil players are sitting next to each other.\"",
     "\"The Assassin has used their ability.\"",
     "\"Marianna is the Courtier.\"",
     "\"Both of my neighbors are good.\""
    ]
   },
   {
    "heading": "Bluffing as the Gossip",
    "items": [
     "There are roughly two ways to bluff as the Gossip—the safe way and the risky way. The safe way is to make safe statements, and do your best to give useless information to the group—this way, the good team is likely to believe that you are good, but ignore your information. Like bluffing as the Soldier, this tends to be safe, but the lack of false information in the group discussion can bite you later on. The riskier way to bluff is to make your Gossip statements as controversial as possible, and do your best to convince the group that your false statements are true, and your true statements are false—this creates a lot of confusion and uncertainty. Like bluffing as the Fortune Teller, this can be riskier initially, but the increased level of false information in the group can work to your advantage.",
     "As a default, deliberately give false statements. Assuming there is no real Gossip in play to get people killed, giving false statements looks more reliable, as it matches the lower kill count at night.",
     "You can't kill with bluffing alone, so be careful giving statements you think are true. However, if you are a Minion that wants to be executed in order to save the Demon, then of course you want to give true statements that look suspicious! However, if the Demon is a multi-kill Demon such as the Shabaloth or Po, then giving regular true-sounding statements can be quite easily believable. Basically, coordinate your statements against the number of deaths at night—true statements are more believable when there's a lot of deaths, false when there are fewer.",
     "Time a false Gossip statement with an unusual death, such as one caused by the Assassin or Godfather, to make it look like your last statement was true. Act shocked! Or, if a good player such as the Tinker, Gambler, or Grandmother dies at night, you can convince the group that not only was your statement true, but that the Tinker, Gambler, or Grandmother might be lying."
    ]
   }
  ]
 },
 "savant": {
  "revision": 3777,
  "flavour": "\"Seventy-two matchsticks on the floor... the sun sets early but the moon is unchanged... a torn piece of cloth... evil in the manor house... three by three... the one we trusted is not what he seems... green light means magnesium... residue, but the pattern is wrong... Seventy-two matchsticks on the floor...\"",
  "ability": "\"Each day, you may visit the Storyteller to learn 2 things in private: 1 is true & 1 is false.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Savant gets amazing information that is different every day and every game, but half of it is false.",
     "Each day, the Storyteller chooses two pieces of information to give the Savant... so get creative! One must be true, and one must be false, and the Savant won't know which is which.",
     "It is up to the Savant to talk with the Storyteller, not the other way around. This isn't a public conversation, and the group can't listen in. It's private.",
     "The Savant can choose to not visit the Storyteller if they wish.",
     "A drunk or poisoned Savant might get two pieces of true information or two pieces of false information."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Once per day, if the Savant requests a private chat with you, take them away from the circle so you cannot be overheard. Whisper two pieces of information, one true and one false, to the Savant. (If you cannot think of two straight away, either take your time or ask them to come back in a few minutes.)",
     "Keep the information you give helpful and related to the game. Avoid saying who exactly the Demon is, or it could be a very short game. If you need help on choosing what to say, give information similar to what Townsfolk abilities would provide."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Savant learns that \"All players wearing glasses are good\" and that \"One player sitting on the black couch is a Minion.\"",
     "The Savant learns that \"A Snake Charmer is in play\" and that \"Everybody got true information last night.\"",
     "The Savant learns that \"The Demon is a woman\" and that \"Ben is evil.\"",
     "The Savant learns that \"Evin and Amy are the same alignment\" and \"There is one Outsider in play.\""
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Each day, you will receive one true piece of information, and one false piece of information. The easiest way to utilize this is to pick which piece of information you believe to be true, and run with it. For example, if the Storyteller tells you that either a) a Mutant is in play, or b) both your neighbors are good, and there is no evidence that a Mutant is in play, then just assume that both your neighbors are good. You might be wrong, but you've made a \"best guess\", which is something.",
     "In some situations, one half of your information may be proved to be true, in which case, the other piece of information is false. Or, one half of your information is proved to be false, in which case the other half of your information must be true. This gives you multiple facts to work with. For example, if you learnt that either a) the Minion has blonde hair, or b) there are 3 Outsiders in play, and all evidence is pointing to the fact that the Minion is dead (and no dead players have blonde hair), you can safely assume that there are 3 Outsiders in play.",
     "You can sometimes deliberately prove that one half of your information is true or false. Again, this gives you more facts as a result. For example, you learn that either a) the Demon is wearing a collared shirt, or b) all players on the black couch are good. If you deliberately execute all players wearing collared shirts, and the game continues with the Demon still killing at night, then you know that the Demon was not wearing a collared shirt, and therefore that all players on the black couch are good.",
     "False information is just as useful as true information, if you know it to be false. When mentally reversing a fact from false to true, be careful that you do not make a logical error. For example, if you learn that \"the Witch chose a good player last night\", and you come to believe that information is false, reversing this information to mean \"the Witch chose an evil player last night\" is not necessarily correct. There may be no Witch in play. Or the Witch might be dead. The reversal of \"the Witch chose a good player last night\" is \"all good players are free from the Witch's curse and may safely nominate\".",
     "Each day, you will get two pieces of information. Whilst it may sometimes seem impossible to determine which of these pieces are true, as the game progresses, you can compare later information to earlier information, and this may lead to definite conclusions. For example, if on the 1st day, you learn that a) a Snake Charmer is in play, or b) all players wearing hats are good, then on the third day, you learn that either a) a new player became the Demon last night, or b) the Minion is dead; this information overlaps. If you assume that the Demon has been swapped by the Snake Charmer, you can deduce that at least one player wearing a hat was evil on day 1, and the Minion is still alive.",
     "Tell the group your information each day so they can help you remember it all. It can be difficult to remember everything the Storyteller told you once the days start getting numerous. You need to be a Savant, after all! Telling the group can help make sure nothing is forgotten. Alternatively, if you have an excellent memory (or you can secretly write down the information without the Storyteller catching you, or the Storyteller actually lets you write down information), staying quiet for a few days and revealing everything at once can be devastating.",
     "To maximize the information that you receive, do whatever you can to survive as many days as possible. Bluff as a character that the Demon does not want to attack, such as the Sage, or the Clockmaker, or Seamstress who has already used their ability, or simply stay quiet. The longer you survive, the more information you have to work with. Don't leave it too long though... with players dying left, right, and center, due to the Witch, Cerenovus, and Mutant, you may need to reveal your information earlier rather than later to help the good team kill an evil player or two. This is particularly helpful if an Evil Twin or a Vortox is in play, as you'll need to correct the good team's information with what you know.",
     "Pay attention to the wording that the Storyteller uses—small changes can have drastically different consequences. Since the Savant can be a difficult character for Storytellers to have in a game, as they need to create information that is helpful to you, but not game-endingly unfair for the evil team, many Storytellers choose their words very carefully. Remember exactly what was said, to avoid confusion. For example, if the Storyteller says \"All Minions are on the blue couch\", and you tell the group that \"all players on the blue couch are Minions\", you have made a logical error. Or, if the Storyteller says \"The Demon is wearing glasses\", and you tell the group \"The Demon is someone who wears glasses\", be aware that these statements are slightly different—if the Demon takes their glasses off without you noticing, and you keep telling the group that the Demon is wearing glasses, you will be in error.",
     "Visit the Storyteller every day, to receive as much information as you can. The more days that you visit the Storyteller, the more you learn, but the more likely the Demon is to kill you at night. The Savant is often too dangerous a player for the Demon to keep alive, so if the Demon player sees you visiting the Storyteller each day, they may attack you at night, even if you have not publicly revealed that you are the Savant.",
     "Wait a few days before visiting the Storyteller. While this will mean that you get less information overall, it may mean that you live longer and that any information that you do receive is more valuable. Typically, information you get when there are only 3, 4, or 5 players left alive will be more useful, because it refers to fewer players. For example, learning that 1 of 2 players is a Minion is handy when 12 players are alive, but it is VERY handy when just 3 players are alive."
    ]
   },
   {
    "heading": "Bluffing as the Savant",
    "items": [
     "Keep your information simple! Not only does this make it easier to keep your story straight in general, but it is much easier to undermine the good team if they can follow your argument. For example, try giving information like a) I have an evil neighbor OR b) there is a Clockmaker in play. These statements can enable you to back up your Demon (bluffing as a Clockmaker) or cast shade on your neighbors.",
     "Give complex and confusing information! While this can be trickier to deal with, you can trip the good team up trying to unravel what your information means, taking their focus away from other evil players. For example, your information could be a) that there are more evil players in even steps away from you OR b) the evil players have one good player between them. These tricky statements will take some time to decipher.",
     "Ask the Storyteller for advice on what sort of information they would give. You'll be going up to them every day anyway—different Storytellers will give different bits of information depending on their personal style and the game setup. You won't get anything specific (you're not actually the Savant), but they'll definitely give you some ideas. For example, the Storyteller may tell you that they would give you information about in-play characters, or the alignments of players in certain locations.",
     "Don't be too specific—specific statements can be easily disproven. For example, if you confidently say that \"Lachlan is the Town Crier\" and he isn't, then your other statement has to be true... which is a problem if that statement implicates any of your evil team.",
     "Give two false statements or two true statements. The things that you know to be true (e.g., your evil team) are not things you want the group to know about. Bury the truth by masking it as the false statement to something obviously true, or throw suspicion around by making two false statements that undermine the claims of good players. For example, if the Demon is a No Dashii, you could claim that a) the Demon is a No Dashii OR b) Kurt is good. If Kurt has been verified by other information (e.g., if he's dead and an Oracle has read him), then people will naturally tend towards believing the Demon is not a No Dashii.",
     "Use your information to pit good players against each other! Tell everyone sitting together on a couch that one player there is evil. Claim mutually exclusive statements—for example, if you have a Dreamer and Philosopher running your game, claim that your information was a) there is a Dreamer in play OR b) there is a Philosopher in play. Driving a wedge between good players and casting doubt on their information is a great way to protect the evil team and keep things confused.",
     "Give information that leads to the endpoint you desire. This can be tricky, but rewarding if you pull it off. The idea is to give information that overlaps on a particular point in such a way that something is true (or false) no matter which statement the group accepts as the \"true\" one. For example: say you are trying to protect your Demon from suspicion, and they are a woman and sitting next to you. You can claim your information was a) the Demon is a man OR b) both my neighbors are good. No matter which one of these statements ends up being false, it clearly absolves the Demon of any guilt!"
    ]
   }
  ]
 },
 "courtier": {
  "revision": 3820,
  "flavour": "\"I am more afraid of an army of one hundred sheep led by a lion than an army of one hundred lions led by a sheep.\"",
  "ability": "\"Once per game, at night, choose a character: they are drunk for 3 nights & 3 days.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Courtier gets a character drunk, without knowing which player it is.",
     "Once per game, the Courtier chooses a character to be drunk for three nights and three days, starting immediately.",
     "The Courtier does not learn if they were successful or not, so they might choose a character that is not in play.",
     "The Courtier chooses a character, not a player. The Courtier player may need to be reminded of this. Evil players bluffing as the Courtier may also need to be reminded.",
     "If the drunk or poisoned Courtier chooses a character, that character is not drunk, even if the Courtier later becomes sober and healthy. If the Courtier made a character drunk, but the Courtier becomes drunk or poisoned, the player they made drunk becomes sober again. If the Courtier becomes sober and healthy again before the three nights and three days have ended, that player becomes drunk yet again."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Courtier. They either shake their head no or point at any character icon on their character sheet. Put the Courtier to sleep.",
     "If the Courtier chose a character icon and that character is in play, the player of the chosen character becomes drunk for three nights and three days. Tonight, mark them with the Courtier’s DRUNK 1 reminder. The next night, replace the DRUNK 1 reminder with the DRUNK 2 reminder. The next night, replace the DRUNK 2 reminder with the DRUNK 3 reminder. At dusk on the next night, remove the DRUNK 3 reminder, and the Courtier loses their ability—mark them with the NO ABILITY reminder and remove their night token from the night sheet.",
     "After the Courtier chooses a character to make drunk, do not wake the Courtier for the rest of the game.",
     "In other editions, there can be multiple copies of the same character in play. The Courtier only makes one of them drunk."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "For four nights, the Courtier wakes but does not use their ability. During the fifth night, they make the Shabaloth drunk. For the next three nights, the Shabaloth acts but cannot kill anybody.",
     "The Courtier uses their ability while drunk. Nothing happens, but they are not woken again.",
     "The Courtier makes the Mastermind drunk. The Po is executed while the Mastermind still lives. The game ends and good wins."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Courtier is unique in that you choose a character, not a player. This means you select an actual role, and if they exist in your game they will be drunk. This is different from the Poisoner, who chooses a player to be poisoned regardless of who they are. Thanks to this, you have some different strategies available to you!",
     "You can only use your ability once in the entire game, so time it well! The later you make your choice, the more information you will have about the game's state and what characters are in play and causing mayhem. On the other hand, the evil team will be keen to target you as soon as they possibly can, so using your ability early can ensure you get it off and learn something before you die. It's up to you to judge the landscape of your particular game and make your choice!",
     "Obviously one of the strongest uses of your ability is to target the Demon—if you can block the Demon by getting them drunk, then the good team will have three nights of reprieve and the evil team will be at a severe disadvantage. The biggest tell for which Demon is in play is the number of deaths each night—spot a pattern there, and you can pick out a deadly Shabaloth or cunning Po before they unleash their devastating attacks.",
     "Another powerful strategy you have available to you is to get Minions drunk. A drunk Assassin or Godfather won't be able to unleash unexpected deaths on the town, though getting the timing right can be very tricky—only aim for these if you're really sure it's going to help the good team out. A drunk Devil's Advocate or Mastermind is a little more insidious, since the evil team often rely on their abilities to save them in a pinch, and the drunkenness will not be obvious right away. An evil team who thinks they have a Mastermind in their back pocket may be okay with letting their Demon die, when in fact they're about to lose the game!",
     "In most cases, getting good players drunk is probably not the best use of your ability, but there are some cases where it can be viable. For example, a drunk Tinker can no longer die randomly, a drunk Grandmother will not die alongside their grandchild, and a drunk Moonchild who dies will not cause an extra good player's death.",
     "If you suspect that someone may not be who they claim to be, you can choose the character they're claiming and see if their story changes. For example, if a Chambermaid continues to come out with 'true' information after you've had a few too many drinks with that character, or an Exorcist continues to 'block' the Demon after they're supposed to be hammered? (Note: if you're wrong and you make the actual Chambermaid or Exorcist drunk, you may gain some suspicion and ire for undermining the good team! It's a risky play with a big payoff.)",
     "If you're just not sure who to make drunk and you're rapidly running out of days, a valid option is to simply choose the most deadly character on the script. Whether or not they are in play, you can now be completely confident that they are not impacting your game at all, allowing the good team to rule them out of any reasoning. (Who is the most deadly character in Bad Moon Rising, you ask? Well, that's up to you! ;) )"
    ]
   },
   {
    "heading": "Bluffing as the Courtier",
    "items": [
     "Wait a few days before claiming that you are the Courtier, or at least wait a few days to claim to have used your ability. That's what a real Courtier would usually do. Also, remember that a real Courtier chooses a character to make drunk, not a player.",
     "The easiest way to bluff as the Courtier is to claim to have used your Courtier ability on a Demon or Minion, and then have that have no obvious effect. For example, claim that you used your ability on the Pukka, but since a kill still happened at night, you must have guessed the wrong Demon. \"Getting it wrong\" this way is quite common for a Courtier, so doesn't look majorly suspicious, as long as the group is confused about which evil characters are in the game.",
     "Bluffing and \"getting it right\" can be much more devastating, but also more risky. If you can convince the group not only that you are the Courtier, but also that you have nullified the ability of an in-play evil character, the group will be extremely reluctant to kill you. Suckers.",
     "If you claim to have chosen the Demon that is actually in play, or at least the Demon that the good team thinks is in play, then you may need to organize with the Demon so as no deaths occur at night. A drunk Demon can not kill, so in order to look like you have actually done this to the Demon, the Demon will need to either not kill, or have a different reason for deaths occurring at night, such as the Gossip or Tinker, for your bluff to be believed. However, this gambit can be a game winning one for you, particularly if you do it late in the game. If the good team believes that the Demon is drunk, they may not execute anybody when just 3 or 4 (or even 5 or 6) players are left alive, and a savvy Demon such as the Shabaloth or Po can win at night by killing multiple players at that point.",
     "Pretend to take a crucial character's ability out of the game, and therefore out of the good team's consideration. If you are the Mastermind, you can claim to be the Courtier that has selected the Mastermind, which means that they will be taken completely by surprise when you snatch victory the day after executing the Demon. If you are the Pukka, you can claim to be the Courtier that has made the Pukka drunk, which, when deaths continue at night, will convince the group that a different Demon is in play, and they will completely ignore the possibility of the Pukka's poisoning. Nice."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Summoner If the living Summoner has no ability, the Storyteller has the Summoner ability.",
     "Vizier If the Vizier loses their ability, they learn this, and cannot die during the day."
    ]
   }
  ]
 },
 "seamstress": {
  "revision": 3775,
  "flavour": "\"Did you hear that stranger in the cashmere coat put the word on our young Belle? And she said yes? Well, that's nothing compared to what Harry and that juggler got up to at the fair! The things I could say if I was a tattletale... my, yes.\"",
  "ability": "\"Once per game, at night, choose 2 players (not yourself): you learn if they are the same alignment.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Seamstress learns whether two players are on the same team as each other.",
     "They only get this information once per game, so they had best choose wisely when and who.",
     "They may choose alive or dead players or even Travellers."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Seamstress. They either shake their head no or point at any two players except themself.",
     "If they shake their head no, nothing happens. Put the Seamstress to sleep.",
     "If they point at two players, either nod your head yes (to indicate these players have the same alignment) or shake your head no (to indicate these players do not have the same alignment). Put the Seamstress to sleep. The Seamstress loses their ability—mark them with the NO ABILITY reminder and remove their night token from the night sheet."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "During the first night, the Seamstress chooses two players, who are the Barber and the Clockmaker. Because they are both good, the Seamstress learns a \"yes\".",
     "During the first three nights, the Seamstress chooses not to use their ability. During the fourth night, they choose two players, who are the Fang Gu and the Sweetheart. The Seamstress learns a \"no\".",
     "The Pit-Hag turns the Mathematician into the Witch, who remains good. Later that night, the Seamstress chooses the two players, who are the Witch and the Town Crier. The Seamstress learns a \"yes\" because they are both good."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Wait a couple of days before using your ability. This has some risk attached because you can obviously be killed in that time, but waiting will give you an idea of the layout of the game, who is claiming what, and who you find suspicious. It also means there is a smaller pool of alive players to choose from since there will have been executions and Demon kills.",
     "Use your ability as soon as possible! You only have one shot, and if you die before you use it, then you'll be kicking yourself. Even picking two random players on the first night is better than picking nobody!",
     "A common mistake that Seamstresses can make is not remembering that you detect the same alignment—not \"good\" alignment. This means if you get lucky enough to pick two evil players, then they will register as 'Yes' for your ability. It is much more likely to get two good players, but if you're not sure, try coordinating your information with other information gatherers (e.g. Clockmaker) and see if they line up with your concerns. You can also watch your two players and see if they begin colluding before you get a chance to reveal they're the same alignment.",
     "If you have a player that you trust is good (alive or dead), you can use this person as a reference point for another player's alignment. If you get they are of different alignments, then you can be reasonably sure it's the unknown player that's the evil one. This is especially potent when dealing with a troublesome Evil Twin.",
     "Use your ability on people you don't know much about! Learning whether two people are on the same team or not is very powerful, and will help you decide whether or not to trust them when they begin revealing who they are and what they do.",
     "Pick people for your ability that have a lot of sway over the game. Figuring out if a Savant or Flowergirl claim is legitimate is usually more potent than figuring out if that Barber is being upfront.",
     "In general, try to pick players who are not your neighbor. If you are sitting next to a No Dashii, they will poison you and of course read positively to your information. By picking players further away from you, you will still be getting poisoned information, but at least you know there isn't a potential Demon in the mix muddying things up further."
    ]
   },
   {
    "heading": "Bluffing as the Seamstress",
    "items": [
     "Tell 2 good players that they are different alignments to each other. With any luck, each will mistrust the other, and the rest of the group will be suspicious of both of them! Juicy!",
     "If a good player has convinced the group that they are good, or is on their way, choose this player and an evil player, and tell the group that they are the same alignments. If the good player is believed to be good, the evil player will be believed to be good as well.",
     "You can use your Seamstress ability to confirm that evil players are good by \"choosing\" both evil players. If the group has no idea who is good and who is evil, you can tell the truth—by telling the group that the evil players are the same alignment. The group will normally assume that this means that they are both good, because the likelihood of a real Seamstress choosing two evil players is quite low. For example, tell the group that the Pit-Hag and the Vigormortis are the same alignment—the good team will probably think they are both good.",
     "Alternatively, if the group is fairly certain that an evil player actually is evil, you can tell the group that you choose this player and fellow evil player, and learnt that they are different alignments. If the group believes that the first player is evil, they will believe that the second is good. For example, if the group believes that the Witch player is evil, you can tell the group that you learnt that the Witch player and the No Dashii player are different alignments. With any luck,the good team will assume that this means that the No Dashii player is good. If the Witch has any smarts, they will look even more evil, get executed, and you and the Demon can sail to victory.",
     "Claim to have used your Seamstress ability sooner rather that later. Since you are evil, and particularly if you are the Demon, you will probably live longer than a real Seamstress. However, this is not an excuse to claim to have used your Seamstress ability on the 6th night of the game. Any Seamstress worth their salt would have used their ability in the first half of the game, not the second half, due to the risk of dying and not getting to use their ability at all.",
     "Remember that a Seamstress cannot choose themselves. They must choose two other players."
    ]
   }
  ]
 },
 "philosopher": {
  "revision": 3773,
  "flavour": "\"If anything is real, beer is real. Drink, for tomorrow we may die.\"",
  "ability": "\"Once per game, at night, choose a good character: gain that ability. If this character is in play, they are drunk.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Philosopher decides their own ability.",
     "They can do this once per game. When they do so, they gain that character's ability. They do not become that character.",
     "They may want to wait a while to choose. If the Philosopher chooses a character that is already in play, the player of that character becomes drunk. If the Philosopher then dies or becomes drunk or poisoned, the player they are making drunk becomes sober again.",
     "If the Philosopher chose a character that was not in play at the time but is in play now, that character is drunk.",
     "If the Philosopher gains an ability that works at night, they wake when that character would wake. If this ability is used on the first night only, they use it tonight.",
     "If the Philosopher regains their ability via the Bone Collector, or uses their ability twice via the Barista, the Philosopher may choose a new ability, or the same ability as before.",
     "If the Philosopher's ability works while dead, such as the Klutz's, it works if the Philosopher is dead."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Philosopher. They either shake their head no or point at any Townsfolk icon or any Outsider icon on their character sheet. Put the Philosopher to sleep.",
     "If they pointed to an icon of a character not in play, swap the Philosopher token with the chosen character token and mark them with the IS THE PHILOSOPHER reminder.",
     "If they pointed to an icon of a character in play, the player of the chosen character becomes drunk—mark them with the DRUNK reminder. (You can now use the duplicated character's reminders for the Philosopher). If the Philosopher dies, the player made drunk by the Philosopher becomes sober—remove the DRUNK reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Philosopher chooses to gain the Dreamer ability. From now on, they act when the Dreamer normally acts.",
     "During the third night, the Philosopher chooses to gain the Clockmaker ability. That night, they learn the distance from the Demon to the nearest Minion.",
     "The Philosopher chooses to gain the Artist ability, but there is already an Artist in play. The Artist player becomes drunk. Later, the Philosopher dies, so the Artist player becomes sober again. (They would also become sober if the Philosopher became drunk or turned into a different character.)"
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Philosopher's strongest asset is their versatility. You can emulate any good character on the list! Try to get a read on what the good team is lacking and/or what would be most effective in countering the evil team. Every Townsfolk is a viable option:",
     "Clockmaker - Since the Clockmaker gets their information on the first night, you can safely gain a Clockmaker's ability at any point in the game after that. Not only will this allow you to confirm an existing Clockmaker's information, but getting this information later in the game can help you make connections between Minions and Demons when combined with other players' information.",
     "Dreamer - If people are clamming up about their characters, choose the Dreamer to get that information out in the open! A Dreamer gets amazing information and can quickly build up trust with other good players. It is also a fantastic detector for the Vortox!",
     "Snake Charmer - The Snake Charmer can detect who is and who isn't the Demon, and cannot be affected by the Vortox, making their information especially potent. It also affords you the opportunity to turn into the Demon, but surely you'd never abuse your power for something like that, right?",
     "Mathematician - Knowing who is and isn't getting reliable information is vital in Sects & Violets, especially when contending with Demons like the No Dashii. If you want to get a read on how accurate the good team's info is, nobody is more effective than the Mathematician.",
     "Flowergirl - The innocent Flowergirl terrifies Demons more than most Townsfolk in Sects & Violets. Knowing when the Demon did or didn't vote can be crucial information, narrowing down the places for the Demon to hide in the innocent village. Becoming this character secretly is even better, since you might be able to lull the Demon into a false sense of security.",
     "Town Crier - What the Flowergirl is to Demons, the Town Crier is for Minions. This is a great option if you have a Witch in play, since good players will be more nervous to nominate and evil players more bold. This is another one worth secretly selecting, as Minions will get comfortable thinking no Town Crier is around... and then suddenly there you are!",
     "Oracle - Being able to trust the dead is extremely important in Blood on the Clocktower. Unfortunately, Demons like the Vigormortis make that a more difficult prospect in Sects & Violets, as the Minions infiltrate the dead under the guise of being innocent Demon victims. The ultimate counter to this is the Oracle, who judges the dead. Even without worrying about the sneaky Vigormortis, your information is amazing.",
     "Savant - If you're feeling like there's just not enough information in the game in general, the Savant is the solution. Getting hints every single day directly from the Storyteller will give you a lot of varied and interesting facts to work with, and will help the good team immensely as they try to piece together who is evil.",
     "Seamstress - Checking the alignments of other players will give you instant insight into whether you should trust them or not. If you have any suspicions about a particular player or player(s), the Seamstress can give you some insight into their true selves. This also has the advantage of being a \"once per game\" ability, which means you can coordinate your transformation with the initial Seamstress, and get you both reliable information.",
     "Artist - Being able to ask one yes/no question of the Storyteller about the game is very powerful—do not underestimate this ability and what you can bring to the game at a crucial moment. The sky's the limit! Similar to the Seamstress, the Artist only uses their ability once, so be careful about your timing —you could end up getting two Artist questions with a bit of care!",
     "Juggler - The Juggler acts on their first day, not the first day of the game. This means that a couple of days in, you can unexpectedly emerge as the Juggler and confirm a number of claims quickly and easily. Many players will be reluctant to reveal themselves on the first day, but open up as time goes on—this gives you an edge over a real Juggler.",
     "Sage - Claim to be any other Townsfolk on this list for any other reason, but actually acquire the Sage's ability. The concept of a Flowergirl or Savant appearing in town will make any Demon nervous... making it the perfect bait to get the Demon to kill you at night.",
     "You can also select an Outsider, such as the Barber or the Klutz. This is not as powerful as transforming into a Townsfolk, but there's a couple of reasons why this might be worthwhile:",
     "You make an existing Outsider drunk. If you think the Demon might target a Sweetheart, for example, you can transform and make them drunk. This means at the point their ability would normally activate, they are drunk and harmless.",
     "The Klutz's ability is scary, but reliable. You know for certain that if the game does not end, the Klutz's choice must be good (assuming they are the Klutz). If you are desperate for information or just like taking risks, this might be a viable option for you.",
     "Using your ability early can often be to your benefit—the earlier you act, the more information and impact your new ability will have on the game overall. It also means that if the Demon kills you, at least you've gotten something to work with. Nobody wants to die a mere Philosopher!",
     "Selecting an ability later in the game is more risky, but allows you to make a more considered choice about who you become. You'll have a better idea of who is in play, what sort of evil you're competing with, and what kind of character would be most effective to strengthen the good team's position. For example, if you suspect a Vigormortis, choose the Oracle. If you have a troublesome Evil Twin situation, perhaps select the Seamstress. Just need a straight answer already? Go with the Artist!",
     "Gather information before you make a decision! Causing in-play characters to become drunk can hurt your team as much as you might potentially help. Knowing who is in play and who you can transform into without impacting your teammates is very important.",
     "If a player is giving regular information, such as the Oracle or the Dreamer, then you can secretly, and deliberately, duplicate them. Since they are now drunk, their information should be different than yours, or show some other drastic change. If their information remains consistent, even after you have made them drunk, then they are almost certainly evil.",
     "Screw the rest of the advice on this page and just pick your favorite character! Snake Charmer, anyone?",
     "Sometimes, it might be best to deliberately double up with an in-play character. This ensures that a particular character's information definitely gets into the game even if the Demon kills one of you. This also means that the good team is less incentivized to execute you. For example, if an Evil Twin is in play, and you are afraid that the Town Crier will not survive the night, you can appropriate their ability. The good team still learns if a Minion nominated, as if you die tonight, the original Town Crier will get the news. It's win-win."
    ]
   },
   {
    "heading": "Bluffing as the Philosopher",
    "items": [
     "To negate the effect of a particular player, claim to have selected their ability. You can claim to have already done this—because you didn't know that character was in play. Or you can claim to do it afterwards—because you didn't believe that the good player was the character they said they were, or you simply wanted to double up on the one character for extra insurance. For example, a Savant is in play, and getting great information. That night, you claim to acquire their ability, which would mean the real Savant's information is entirely unreliable and should be ignored. When asked why you did this, you say that the Savant information is very useful, and the Demon cannot kill both Savants at once. And besides, you weren't so sure that the Savant was actually telling the truth anyway.",
     "The Philosopher is a good bluff to fall back on, if your initial bluff doesn't work, or your bluff doubles up with an in play Townsfolk. When the good player claims to be the same character as you, you can say that you are the Philosopher, later acquiring that character's ability.",
     "To cause maximum confusion, choose a very disruptive information character. The Savant is tricky, requiring an elaborate set of information for you to create each day, but can be very disruptive. A Clockmaker is a simple bluff, but can lead the good team down the garden path very easily. The Seamstress or Artist can cause all manner of chaos, while the Dreamer or Juggler tend to confirm information that the good team already knows, while helping you hide without much disruption.",
     "Instead of just telling the group which character you selected, get the group's input on what you should turn into. Ask them what character they think will be the most beneficial. You can do this in secret, by whispering to one or two people, or ask the group publicly. The good team has a tendency to trust helpful people, and there is nothing more helpful than getting their input into what character you should become.",
     "If an evil player is bluffing as a character, and it is not going well, claim to have acquired that character's ability. If their information wasn't adding up, the good team may now believe them if they believe that you are the Philosopher that has turned into their character and is making them drunk. And if they are still suspicious for that evil player, then you can always say that you turned into their character because you thought they were suspicious too. For example, if a fellow Minion is bluffing as the Flowergirl and the information that they are giving isn't making much sense, the good team will be suspicious that they are evil. If you say \"Aha! The Flowergirl's information is wrong because I am the Philosopher-turned-Flowergirl, and the original Flowergirl is now drunk. That makes perfect sense!\", then the good team may trust both you and the Minion. If, however, the good team is still suspicious that the Minion is not actually the Flowergirl, you can say \"I agree. That was why I was comfortable turning into a supposedly in play character. If the Flowergirl ain't the Flowergirl. then it doesn't matter if I steal their ability.\" Boom."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Bounty Hunter If the Philosopher gains the Bounty Hunter ability, a Townsfolk might turn evil."
    ]
   }
  ]
 },
 "professor": {
  "revision": 3822,
  "flavour": "\"The process is simple. Attach the hydraulic confabulator to the modified chi matrix amplifier, add 20 CCs of pseudodorafine, keep his Z levels above 20%, and your husband will be fine. Now, all we need is a lightning strike.\"",
  "ability": "\"Once per game, at night*, choose a dead player: if they are a Townsfolk, they are resurrected.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Professor can bring someone back from the dead.",
     "Once per game, the Professor can choose a dead player. If that player is a Townsfolk, they are resurrected, becoming alive again.",
     "If the Professor chooses an Outsider, Minion, or Demon, then nothing happens, and the Professor's ability is gone.",
     "The resurrected player regains their ability, even a \"once per game\" ability they used already.",
     "Resurrected Townsfolk may or may not get to act on the night of their resurrection, depending on whether they would act before or after the Professor. If they had a \"first night only\" or \"you start knowing\" ability, they immediately wake to use it again, as soon as the Professor goes to sleep."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Professor. The Professor either shakes their head no or points to a dead player. Put the Professor to sleep.",
     "If the Professor chose a dead Townsfolk, the chosen player becomes alive again—mark them with the Professor's ALIVE reminder and remove their shroud. (They wake later tonight if they normally would. If they wake on the first night only, they wake now to use their ability.) At dawn, after declaring which players died, declare which player is alive again. (Do not say why.) The Professor loses their ability—mark them with the NO ABILITY reminder and remove their night token from the night sheet."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Professor chooses a dead player who is claiming to be the Tea Lady. The player is actually the Lunatic. Nobody is resurrected.",
     "The Professor resurrects the Grandmother, who learns a good player's character. At dawn, all players learn the Grandmother player is alive, but not that the player is the Grandmother.",
     "The drunk Professor chooses to resurrect the Minstrel. Unbeknownst to the Professor, the Minstrel was regurgitated by the Shabaloth and is now alive. The Storyteller shakes their head no, because the Professor must choose a dead player. The Professor chooses the dead Fool instead. Nothing happens because the Professor is drunk, and the Professor cannot use their ability again."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Use your ability as early as you possibly can! Evil players will really not want to keep you around, so getting your ability to trigger as soon as possible will give you an edge. Additionally, it is more likely that players who die early in the game will be good Townsfolk, since they are in the majority and evil will be protecting each other.",
     "Use your ability as late in the game as you dare! While risky, you can't underestimate how disruptive the resurrection of a confirmed Townsfolk at the end of the game can be for the evil team. The good team will be able to rally around both you and your revived Townsfolk, and the evil team will have a lot less options for disguising themselves as the game has worn on.",
     "Remember that if your ability fails, the dead player is either evil or an Outsider. Don't jump to conclusions right away—you could've targeted a confused Zombuul or Lunatic!",
     "Resurrect players who died at night, rather than players who were executed. It's not as sure a thing as in other editions, but players who die at night were probably targeted by the Demon, and are therefore most likely good.",
     "Resurrect executed players if you believe the town has made a mistake! If your ability works, you have absolved an innocent townsfolk. If it doesn't, well, you can be very sure that they were right to execute them the first time. (Bonus strategy: Reveal yourself to a player you believe to be good, and ask them to be deliberately executed so you can bring them back, proving both of you. Especially effective early in the game!)",
     "Successfully resurrect a Townsfolk, and you are going to be one of the more trustworthy good players in the game. While you won't be totally free of suspicion (the Shabaloth is always a concern), you and your revived Townsfolk will know you can trust each other 100%, and most other players will want to join your circle! Use this to your advantage to rally the good team in the face of evil.",
     "When picking who to resurrect, consider telling the player ahead of time what you intend to do. Not only does this lend credibility to the fact that you aren't the Shabaloth (since the Storyteller chooses who is regurgitated), but it also means the player can warn you off if they are an Outsider who is bluffing as a Townsfolk for whatever reason. Additionally, if the player agrees to go along with this plan and doesn't come back, you can be much more confident that they are evil, since they had the chance to stop you and didn't!"
    ]
   },
   {
    "heading": "Bluffing as the Professor",
    "items": [
     "You can't resurrect anyone. Be prepared to explain why your ability failed. The Professor is often a more difficult bluff than other good characters in Bad Moon Rising, so you will need to think ahead.",
     "Claim to have used your Professor ability on a player that the group considers to be suspicious. You can claim to have wanted to \"test\" to see if they were actually a Townsfolk or not. Choosing a suspicious player will more likely make you look like the good player, so is more useful if you are a Demon as opposed to a Minion.",
     "Claim to have used your ability on a trusted good player. When nothing happens, the group will assume (unless you can convince them that you were drunk or poisoned for some reason) that one of you is evil. And the odds are, that if they are trusted, you are not. This strategy is more useful if you are a Minion, as being executed can often be a good thing.",
     "If the Demon is the Shabaloth, and a player is regurgitated at night, this can look identical to a Professor resurrecting someone. If you think this might happen, or if you have quick wits and can claim in the morning that last night's surprise living player was due to your efforts, you can convince the group that you have used your ability effectively. This is doubly damaging if the regurgitated player was actually a fellow Minion.",
     "If you are good player, bluffing as a Professor that has used their ability (and nothing happened) can be a great way to stay alive long enough to use your actual ability. Demons are usually not interested in attacking Professors that have lost their ability, since they are no longer a threat. For example, if you are the Courtier, but want to ensure that you survive long enough to use your drunking ability, claiming to be a Professor that no longer has an ability will usually let you live long enough to do so."
    ]
   }
  ]
 },
 "artist": {
  "revision": 3771,
  "flavour": "\"Mon Dieu! C'est lumineux! My work, she is... how you say... magnifique! Dieu est révélé! Oui.\"",
  "ability": "\"Once per game, during the day, privately ask the Storyteller any yes/no question.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Artist may ask any one question of the Storyteller.",
     "The question may deal with anything at all, phrased in any way they want. The Storyteller honestly answers \"yes,\" \"no,\" or \"I don’t know.\"",
     "It is up to the Artist to talk with the Storyteller, not the other way around. This isn't a public conversation, and the group can't listen in. It's private."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During any day, the Artist can request a private chat with you. Take them away from the circle so you cannot be overheard. They will ask you a question. Whisper \"Yes,\" \"No,\" or \"I don’t know,\" to them, or if you cannot answer in one of these ways, prompt the Artist to ask again in a different way. The Artist loses their ability—mark them with the NO ABILITY reminder.",
     "Like the Savant, evil players bluffing as the Artist may request a private chat with you and pretend to ask a question. To help them bluff, you can pretend to give an answer by nodding or shaking your head."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Artist asks, \"Is the Demon sitting in a brown chair?\" The Storyteller answers \"No,\" because the Demon is in a black chair.",
     "The Artist asks, \"Is David the Evil Twin?\" and the Storyteller answers \"Yes,\" because David is.",
     "The Artist asks, \"How many Minions are alive?\" and the Storyteller says \"Please ask another question. I cannot answer that with a yes, no, or I don't know.\"",
     "The Artist asks, \"Are we winning?\" and the Storyteller answers \"I don't know,\" because even though all the Minions are dead, many good players trust the Demon."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Ask your question as soon as you can on the first day! Between the Demon and the Pit-Hag, you risk losing your question every day that you do not use it. Using it right away negates this risk. There are a lot of questions you can ask knowing nothing else about the game that will give you a great head-start on detecting where evil is hidden in the town.",
     "Hold onto your question for a few days. This is very risky, since the longer you are alive without using it, the greater chance you won't get to. With that said, Sects & Violets is a game stuffed to the brim with information—waiting to hear people's claims and the information they've got available to them can enable you to ask a much more specific and deadly question that could change the course of the game with a simple 'yes' or 'no'. In particular, characters like the Flowergirl, Town Crier, and Oracle give information that can help you narrow down where the evil lies.",
     "Being too specific with your question (e.g. Is Amy the Demon?) will probably result in an unhelpful 'no'. Instead, ask questions that will divide the group into two halves. For example, ask if the Demon is sitting in a particular group—yes or no, you have narrowed down where the Demon is or isn't. Other questions can include asking if there's a concentration of evil players in a particular location, or asking about characters like the Evil Twin.",
     "If you don't have a lot of in-game threads to follow, you can also ask for information outside of the game mechanics and still break the town into groups. For example, if a disproportionate number of players are wearing red shirts. you can ask if the Demon is among them!",
     "Your ability can be used to replicate many information gathering abilities in the game—providing you can phrase them as a yes/no question! Listen to the claims of the people around you and craft your question to cover weaknesses in the good team's info, or to confirm/deny another person's claims.",
     "Hiding from the Demon so they don't kill you before you use your ability is imperative. You can try bluffing as another character, but another option is come out to the town and pretend you have already asked your question. The Demon will not consider you as much of a threat if they believe you, and will probably prioritize more dangerous targets that appear to be still getting information.",
     "Don't ask about the Vortox directly. Asking \"Is there a Vortox in play\" will always result in a \"no\"—either there's no Vortox, or there is a Vortox and you're getting false information. To try and detect Vortox, you can instead give a statement that is definitely true (e.g. \"Does 2+2 = 4?\")—if the Storyteller says \"no\", then you know your information has been compromised in some way.",
     "Another way to inquire after Vortox is to ask after information that can be verified in-game as true. For example: Ask if the Demon is among three players (side note: these three players should not be close enough to be your neighbors, because the No Dashii will confuse your info). If you get a \"yes\", then execute all of them. Then, if the game continues, you know it is probably Vortox. If you get a \"no\", then you either know three players who are not the Demon, or you know that one of them is most likely the Vortox."
    ]
   },
   {
    "heading": "Bluffing as the Artist",
    "items": [
     "The Artist can receive practically any information in the game. Use this to your advantage when you are bluffing—give information that complements the narrative the evil team is trying to build against the good team.",
     "Ask a question that implicates good players as evil. Some examples could include 'asking' if X character is in play, if Y player is sitting next to an evil player, etc. Every good player the town executes thanks to your dodgy information is an execution they didn't spent on your Demon.",
     "Ask a question that indicates your fellow evil players are good! Some examples could include 'asking' if there are more evil players to your left than your right, or if the Demon is sitting somewhere you know they're aren't, or even if X character is in play (when it is actually a bluff being utilized by an evil player). Absolving evil players of guilt in the eyes of the town will see them turn their efforts elsewhere, waiting time on players who are not so much of a threat.",
     "Decide whether your information is going to contradict the good team's information or not. This is riskier as a Demon, since if you contradict, the good team will likely kill you out of suspicion. As a Minion, you can be more deliberate about setting up a counter-argument, since your execution is not the end of the game, and if you manage to convince the group of something false in the meantime, all the better!",
     "Beware of the Vortox—if you know one is in play, you'll have to be careful about giving 'true' information, since the Vortox would make your 'good' information false.",
     "Don't reveal this bluff right away—in the early game, an Artist who has asked their question is prime bait for a mercy execution to appease a potential Vortox. If you're that Vortox, that would be an embarrassing end!"
    ]
   }
  ]
 },
 "slayer": {
  "revision": 3862,
  "flavour": "\"Die.\"",
  "ability": "\"Once per game, during the day, publicly choose a player: if they are the Demon, they die.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Slayer can kill the Demon by guessing who it is.",
     "The Slayer can choose to use their ability at any time during the day, and must declare to everyone when they're using it. If the Slayer chooses the Demon, the Demon dies immediately. Otherwise, nothing happens.",
     "The players do not learn the identity of the dead player. After all, it may have been the Recluse!",
     "A Slayer that uses their ability while poisoned or drunk may not use it again.",
     "The Slayer will want to choose an alive player. Even if the Slayer chooses a dead Imp, nothing happens, because a dead player can't die again.",
     "Players may say whatever they want at any time, so a player who's pretending to be the Slayer may pretend to use the Slayer ability."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During the day, the Slayer can declare that they wish to use their ability. If so, the Slayer points at any player. If the chosen player is an alive Demon, declare that the chosen player dies—put a shroud on their character token in the Grimoire. If the chosen player is not an alive Demon, say \"Nothing happens.\" Either way, the Slayer loses their ability—put the Slayer's NO ABILITY reminder token by the Slayer token.",
     "If a player is bluffing as the Slayer and declares they wish to use their ability, act as if they were indeed the Slayer—allow time for discussion, let them make the decision, and act like you're fiddling with tokens in your Grimoire, then say “Nothing happens.”",
     "When the Slayer declares that they wish to use their ability, give the group a minute or two to discuss who the Slayer should choose. This allows the group to feel responsible for the win (or the loss!), but the Slayer always makes the final choice."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Slayer chooses the Imp. The Imp dies, and good wins!",
     "The Slayer chooses the Recluse. The Recluse dies, but the game continues, because the Recluse is registering as the Imp.",
     "The Imp is bluffing as the Slayer. They declare that they use their Slayer ability on the Scarlet Woman. Nothing happens."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Using your ability late in the game is far more effective than using it early in the game. When fewer people are alive, there is a greater chance that you will select the Demon and win the game. Also, if fewer than five players are alive, then the Scarlet Woman cannot become the Demon after you kill it.",
     "However, using your ability early in the game is better than not using your ability at all because you're dead. Most players will die before the final day arrives, so the odds that you'll also be dead by then are high. Make sure you use your ability before you die. The Demon will want to kill you as soon as possible, so it is usually best to wait, then claim to be the Slayer only on the day that you intend to use your ability.",
     "Coordinate with the other good players to help you select which player to choose. When you tell the group that you are the Slayer, you may find that many players reveal who they are and what information they have, so that you can make the best decision about who to slay. You can make particular use of a Fortune Teller's info to find people who might be the Demon.",
     "Most of the time, the player that you choose to slay will not be the Demon. This is still useful to do, since you now know a player that is definitely NOT the Demon. Knowing who the Demon isn't is almost as useful as knowing who the Demon is.",
     "Sometimes, it can be useful to choose to slay a player, not because you think that they are the Demon, but because you just want to make sure that they are not. For example, if a player is claiming to be the Saint, and is about to be executed, you can prove that they are not the Demon by using your ability on them—if they don't die, you will probably want to execute somebody else instead!",
     "An advanced strategy can be to try to influence the Demon's kills with your shot. If someone claims to be the Ravenkeeper, try to slay them. If they aren't the Imp, the real Demon will be forced to make a difficult choice: to kill them, and give them information, or to leave them alive late into the game with everyone knowing they aren't the Demon?",
     "When you choose to use your ability, the Storyteller should allow a minute or so for the group to discuss who they think you should choose. They may give you advice, but it is always your decision. This period can be a good time to pretend to be \"about to choose\" a particular player... just so you can watch to see how much they sweat under pressure. If, for example, you really want to slay the player claiming to be the Mayor, you can tell the group that you are really keen to choose the player claiming Soldier, but secretly you want to see how the Soldier player reacts before making your final choice.",
     "If you find a Monk in play, convince them to protect you every night. This way, you can publicly claim to be the Slayer, safe in the knowledge that the Demon can not kill you tonight. Whilst the Monk is alive, you know you will always be alive tomorrow, so are under no pressure to use your ability today. If the Monk dies at night, you are no longer safe, but if you die at night whilst the Monk is still alive, then you know the player is not actually the Monk.",
     "Beware the Poisoner! If you publicly claim to be the Slayer, even if the Monk is protecting you, you are a prime target for poisoning.",
     "Your ability may work on the Recluse, since the Recluse might register as the Demon. If your target dies, and claims to be the Recluse, then they might actually be the Recluse... or they could have been the Demon, but had a Scarlet Woman who is now the Demon.",
     "You can use your ability at any time during the day. There's no need to rush. You can even use it with the day about to end. On the block? Take your shot. Even if you don't have a clue who the Demon is, it's better to have shot someone than to die unspent.",
     "Remember that your ability only works on the Demon. A person surviving your shot does not prove that they are good, merely that they are not the Demon.",
     "Be aware that the Imp may change players throughout the game. If you choose to slay a Minion early in the game, nothing will happen, but that same player may be the Imp by the end of the game."
    ]
   },
   {
    "heading": "Bluffing as the Slayer",
    "items": [
     "You would never wake in the night as the Slayer. Instead, you should publicly announce that you want to claim to be the Slayer, and the Storyteller will take care of the rest of your bluff for you. There is nothing tricky about this character as a bluff.",
     "Nobody will ever die as a result of you \"using your Slayer ability\". With this in mind, there are a few ways you can choose to handle it:",
     "Deliberately slaying a Demon or another evil player to make them look like they are not the Demon, which can be useful for setting up bluffs. This is an especially good tactic when combined with the Scarlet Woman, since the real Demon can die and pass their ability to a player who has already been exonerated.",
     "Slaying a good player to confirm them as not the Demon; this will enable you to 'trust' them, and will enable them to want to team up with you because of it.",
     "Alternatively, you can deliberately slay a good player, and then start to appear evil (e.g. Empath, setting yourself up to be read by an Undertaker, etc.) Since you 'protected' a player from suspicion with your ability, they will appear evil as well.",
     "Solicit the opinion of the group on who you should pick. Good players will be keen to help you make the right choice, and working with them will make you look good, also potentially coaxing information characters out from hiding who want to guide you to the right choice.",
     "The Slayer is a good \"backup bluff\". If you claim to be a character that is already in play, or you are otherwise under suspicion by the group, claiming that you were lying about who you were so that you could survive an extra day or two as the Slayer is believable—after all... that is what a real Slayer might very well do.",
     "Bluffing as a Slayer also works for good players! A Slayer with no ability is not a high priority target for the Demon, enabling you to survive and continue secretly gathering information."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Lleech If the Slayer slays the Lleech host, the host dies."
    ]
   }
  ]
 },
 "juggler": {
  "revision": 3769,
  "flavour": "\"For my next trick, as per request, I will need a flower, a bag of beans, a toy snake, a paintbrush, and a motorized gasoline-powered hedge-trimming device. I warn you, this trick may be my last. Oh dear.\"",
  "ability": "\"On your 1st day, publicly guess up to 5 players' characters. That night, you learn how many you got correct.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Juggler takes the risk of convincing people to reveal their characters on the first day, in the hope of guessing as many as possible that are telling the truth.",
     "On the first day, they may guess which players are which characters. That night, the Juggler learns how many guesses they got right...if they are not killed beforehand.",
     "They must make their guesses publicly, so everyone hears what is guessed. They may guess zero characters, or up to five characters, and these characters and players may be different or the same.",
     "If the Juggler made their guesses while drunk or poisoned, but is sober and healthy when their ability triggers that night, then the Storyteller still gives them true information."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During the first day, if the Juggler declares that they are using their ability, then you enter the circle, holding the Grimoire. The Juggler can make up to five guesses, each of any one player and any one character. For each correct guess, mark the Juggler with a CORRECT reminder. (Make sure the players don't see how many reminders you're placing.)",
     "That night, wake the Juggler. Show them fingers (0, 1, 2, etc.) equaling the number of CORRECT reminders. Put the Juggler to sleep. Remove the CORRECT reminders and the Juggler's night token when convenient.",
     "If the Juggler is guessing too fast, prompt them to slow down.",
     "If an evil player is bluffing as the Juggler, it can help their bluff if you pretend to move tokens around the Grimoire as they make their fake guesses."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "During the first day, the Juggler guesses that Marianna is the Town Crier, Lachlan is the No Dashii, and Abdallah is the Sage. That night, the Juggler learns a \"2\", meaning two of those guesses were correct.",
     "During the fourth night, the Savant gets turned into the Juggler. The next day, the new Juggler guesses that Ben is the Pit-Hag, that Ben is the Witch, and that Amy is the Pit-Hag. That night, the Juggler learns a \"1\"."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Try to guess as many good characters as you can! The more good characters you are able to name and confirm, the more good players you'll have in the town that you can trust. This also helps protect you and other information gathering characters from the Demon—you might be a prime target alone, but the Demon will have to choose very carefully if a Savant, Flowergirl and yourself are out and active.",
     "Guessing that someone is an evil character is powerful if you can confirm it, but difficult without a lead. If you intend to go down this path, try to seek out a Dreamer and their information (they'll definitely have one evil character for somebody by the time you use your ability!). This can also be very effective when dealing with an Evil Twin.",
     "Guess the maximum amount of characters you can—you'll get a read on 5 people, and the number you get back will give you a LOT to work with, whether or not it backs up the claims made to you. Getting the fabled 5 is incredibly tricky, but manage it and you'll have 5 people you can completely trust—a massive blow for the evil team!",
     "Guess a small number of characters for focused information on a particular set of players. This can be especially effective for targeting evil players, but you can also use it to confirm the existence of a Vortox by checking information that is verifiable as true.",
     "A proactive Juggler is a high priority target for the Demon. Consider getting someone to double up with you to confuse the Demon about where the real Juggler is. Bonus points if you can find a Sage, since if the Demon picks wrong, it's doubly bad for them!",
     "Convince as many people to reveal as possible, even if you don't eventually target them with you ability. The good team thrives on freedom of information, and your ability facilitates this—use it to get a dialogue happening in your town about information. This has the bonus of allowing the good team to coordinate while leaving the Demon with no clear cut target that they should definitely pick on—no matter what, somebody will be alive the next day with new information.",
     "There's no penalty for guessing the wrong character; in fact, false info is just as useful as true info! If you don't get the number you expected, you might have an evil player in your midst trying to confuse things, or an Outsider like the Sweetheart trying to hide, or even have been affected by the Cerenovus! Figuring out why your number was wrong will give you valuable information about the town.",
     "This is less a tip for the Juggler, and more the Juggler's teammates. Do you suspect your Juggler is not who they claim? Lie to them! Deliberately giving them a false role and seeing if they detect you is a great test to counter the Juggler bluff. (Just be sure to let them know afterwards!)",
     "Not everyone will want to reveal to you. Evil players will be among them—having a confident bluff on the first day can be a struggle, especially if they are a Minion. However, Outsiders (especially ones like the Klutz) and characters like the Oracle or Town Crier will also be reluctant, trying to avoid drawing attention to themselves as Demon targets. It's worth being suspicious of anyone who doesn't share, but don't automatically condemn them either."
    ]
   },
   {
    "heading": "Bluffing as the Juggler",
    "items": [
     "Don't be shy. The Juggler acts publicly. This means that the Storyteller, and the whole group, will hear you make your guesses. Jugglers typically want to guess as many people as possible, and will do their best to convince the group that they are the Juggler, and that as many people as possible should reveal their character. If you are bluffing as the Juggler, get as many people talking about who they are as you can.",
     "Make yourself look good by only guessing good players and confirming that good players are telling the truth. When you support the claims of good players, they will trust you more. For example, if you guess that the Flowergirl is the Flowergirl, the Clockmaker is the Clockmaker, and the Savant is the Savant, and you tell the group that all three guesses were correct, you appear to be very helpful indeed.",
     "Or, make good players look evil by only guessing good player's characters, but telling the group that you guessed a character incorrectly. If you are believed to be the Juggler, this will make these good players mistrust each other. For example, if you guess the Dreamer, the Artist, the Seamstress and the Town Crier, but you tell the group that you only got 3 out of 4 correct, this implies that 1 of these players are lying. With any luck, the group will tie themselves in knots trying to figure out who it is, and executing all four players.",
     "Back up the bluffs of your fellow evil players by guessing their characters. Encourage them to say which good character they are on the first day, then claim that your guesses were correct. For example, guess that the Witch player, who is pretending to be the Sweetheart is actually the Sweetheart, and that the Snake Charmer is actually the Snake Charmer. When you tell the group that you got both guesses correct, the Witch appears good to the group.",
     "Use your ability to undermine the trustworthiness of a particular player, and lay suspicion on them. You can guess just the one character, and tell the group that your guess was incorrect. Or guess their character and another very trustworthy player or two, and say you guessed incorrectly. This technique is especially useful when you target the Good Twin and get them executed, which makes the Evil Twin ability trigger, winning you the game. Or, putting a lot of suspicion on a Savant or a Clockmaker can make them look evil, and their information suspect, giving you a little more breathing room.",
     "Beware tricky players, who may reveal a false character in the hopes of tricking you. Some good players have a reason to lie about who they are. If they do so, and you guess their character, but tell the group that all your guesses were correct, then they will now that you are lying. You can always claim that it is actually they who are lying, or that the incorrectness of your information is due to a No Dashii or a Vortox or a dead Sweetheart, but that is a trickier argument to be believed much of the time.",
     "Pretending to be the Juggler can reveal some high priority targets for the Demon to kill. Many Demons will want to kill a Flowergirl or Savant or Oracle as soon as possible, or other powerful characters for the current game setup. Getting the good players to reveal who they are can help the Demon choose wisely. Of course, in Sects & Violets, all choices are good choices for the Demon, but some are better choices than others, depending on the situation."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Cannibal If the Juggler guesses on their first day and dies by execution, tonight the living Cannibal learns how many guesses the Juggler got correct."
    ]
   }
  ]
 },
 "soldier": {
  "revision": 3860,
  "flavour": "\"As David said to Goliath, as Theseus said to the Minotaur, as Arjuna said to Bhagadatta... No.\"",
  "ability": "\"You are safe from the Demon.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Soldier cannot be killed by the Demon.",
     "The Soldier cannot die from the Demon's ability. So, if the Imp attacks the Soldier at night, nothing happens. Nobody dies. The Imp does not get to choose another player to attack instead.",
     "The Soldier can still die by execution, even if the nominator was the Demon. The Soldier is protected from the Demon's ability to kill, not the actions of the Demon player."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During the night, if the Demon attacks the Soldier, the Soldier remains alive. (At dawn, declare that no one died at night.)",
     "In other editions, Demons may have abilities other than killing. The Soldier is also protected from all other harmful effects of the Demon's ability, such as poisoning or turning the Soldier evil."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Imp attacks the Soldier. The Soldier does not die, so nobody dies that night.",
     "The Poisoner poisons the Soldier, then the Imp attacks the Soldier. The Soldier dies, because they have no ability while poisoned.",
     "The Imp attacks the Mayor. The Storyteller chooses that the Soldier dies instead. However, because the Soldier cannot be killed by the Demon, nobody dies that night."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "If the Demon attacks you, nobody dies this night. This has two benefits. Firstly, since no good player has died at night, there are more players alive than there ought to have been, allowing the good team more time to execute. Secondly, no death at night supports your claim that you are indeed the Soldier.",
     "You will never know for sure that your ability has worked. If you wake up to no deaths, perhaps there is a Monk in play, or the Imp decided to take a night off terrorising the living and attack someone's already dead corpse. Both of those look identical to the Demon attacking you in the night.",
     "Consider bluffing as a juicy Demon target, such as the Fortune Teller, Undertaker, Empath or Slayer, to attract a Demon attack.",
     "If you can prove that you are the Soldier, then the good team has an enormous advantage on the final day. Instead of good choosing between three (or four) players to execute, they will be choosing between two (or three). Getting an Empath or Fortune Teller to confirm you as not the Demon can be very helpful.",
     "A clever Demon will not attack you again after the first time unless they think they can kill you. If you can convince the Demon that a Monk protected you, the Demon might try to attack you again.",
     "If there are no deaths at night, don't immediately claim to be the Soldier! Perhaps the Demon attacked another player protected by the Monk and has no idea you were ever protected.",
     "If you are unsure whether they are good or evil, allow powerful information characters to bluff as your role. This way, the Demon is more likely to attack you, and less likely to attack them. You can even talk with these players secretly, and agree to publicly claim to be each others' characters—they stay safe, whilst you reveal their information to the group.",
     "If you die at night, you were either poisoned by the Poisoner, or you are the Drunk. This is big information, and very helpful for the group to know. If you were poisoned, then a Poisoner is still alive (and in a one Minion game, you now know which Minion is in play!), which also gives you information about the alignment of the dead players. If you are the Drunk, then nobody else can be the Drunk. Either way, you learn something useful.",
     "Tell the group you are the Soldier at some stage during the game. After all, good will need as much information as they can get at their disposal.",
     "If you have told nobody that you are the Soldier, you are still alive on the final day, and a death has occurred every night so far, then it is probable that a Spy is in play and telling the Demon who to attack. If you notice this happening, pay attention to who is whispering to who.",
     "If you never tell anyone who you are, your role can combo in a very risky way with the Mayor. You might be more confident to execute nobody in final three than anyone else in your position. Even if the Imp is pretending to be the Mayor, and you execute no one, evil hasn't won yet! The Demon still has to kill either you or the other surviving player, and just maybe they'll guess wrong, and you will wake to a second day with just three players alive."
    ]
   },
   {
    "heading": "Bluffing as the Soldier",
    "items": [
     "The Soldier never wakes, and never acts during the day. You would receive no indication that you were ever attacked. You have no information at all to keep track of.",
     "The Soldier is an easy bluff, as you don't give any information and your alleged ability explains your longevity as the game goes on. This does not mean you should rest on your laurels though; because you have no information, people may eventually become suspicious of you as the options narrow. A Soldier who is trying to help good (by bluffing as a juicy target like the Fortune Teller for the Demon to kill, for example) can carry more favor than a Soldier sitting quietly.",
     "Staying quiet and trying not to draw attention to yourself is the mark of a powerful character... or a Soldier trying to draw the attention of a Demon. Sitting quietly and acting cagey about your ability for a few days makes it look like you are genuinely trying to get targeted.",
     "You (or your Demon) can choose to kill an already dead player at night. This will give the illusion that no death actually occurred, allowing you to claim that you were targeted instead.",
     "Because it cannot die at night, information characters often can and will bluff as the Soldier. You can gain the trust of a player doing this by \"revealing\" yourself as the true Soldier, and offering to swap characters with them in order to keep them alive longer while making yourself more of a target. (Bonus: If you have a Poisoner in play, keep this player alive while completely undermining their ability!)",
     "The Soldier cannot die at night (unless poisoned or actually the Drunk). If you die, you'd best have a good explanation ready for why that happened!"
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Leviathan If the Leviathan nominates and executes the Soldier, good wins.",
     "Riot If Riot nominates and executes the Soldier, good wins."
    ]
   }
  ]
 },
 "minstrel": {
  "revision": 3824,
  "flavour": "\"And I shall hear, tho' soft you tread above me... And all my dreams will warm and sweeter be... If you'll not fail to tell me that you love me... I simply sleep in peace until you come to me.\"",
  "ability": "\"When a Minion dies by execution, all other players (except Travellers) are drunk until dusk tomorrow.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Minstrel makes everybody drunk if a Minion dies.",
     "If a Minion is executed and dies, all players (except the Minstrel) become drunk immediately and stay drunk all through the night and all the following day. Townsfolk, Outsiders, Minions, and even Demons become drunk, but not Travellers. This doesn't happen if a Minion died at night.",
     "If a dead Minion is executed, the Minstrel ability does not trigger—a dead character cannot die again! If a Minion is executed but does not die, the Minstrel's ability does not trigger. If the Minstrel is drunk or poisoned when a Minion dies by execution, the Minstrel ability does not trigger."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During the day, if a Minion dies by execution, all other players except Travellers become drunk—put the Minstrel's EVERYONE IS DRUNK reminder in the center of the left side of the Grimoire.",
     "At dusk tomorrow, all players made drunk by the Minstrel become sober—remove the EVERYONE IS DRUNK reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "During the first day, the Pacifist dies. That night, players act as normal, because the Pacifist is not a Minion. During the second day, the Judge executes the Godfather. That night, everyone is drunk, including the Demon, so nobody dies. During the third day, a Minion who is protected by the Devil's Advocate is executed and dies, because the Devil's Advocate is drunk. Again, since a Minion died during the day, the Minstrel makes everyone drunk.",
     "The Assassin is executed, so the Minstrel makes everyone drunk. The next day, the Godfather is executed, so the Minstrel makes everyone drunk again. The Demon could not kill on either night. The next day, the evil Apprentice Mastermind is exiled, so that night everyone becomes sober again, because the Minstrel ability doesn't trigger from a Traveller being exiled.",
     "During the day, the Assassin dies, so the Minstrel makes everyone drunk. The following day, the Zombuul is executed and dies for the first time. Good wins, because the Zombuul is drunk and so has no ability."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "At first glance, the Minstrel does not seem that powerful, but in actuality you gain some of the most reliable information in the game. After any day with an execution, you know with confidence that if anyone dies at night, the recent executee is not a Minion. Since an executed Demon typically ends the game (Zombuul and Mastermind aside), you can in fact be reasonably confident that they are actually good!",
     "If the town does successfully execute a Minion, the Minstrel ability will activate, and nobody will die that night. This does not mean that a night without death is any guarantee that your ability was the cause though. In Bad Moon Rising, there are as many reasons people don't die as there are reasons they do (e.g. Exorcist, Innkeeper, Po charging up)! To be sure your ability is the cause and the recent executee should be condemned, do some sleuthing—since you affect all abilities in the game, you should be able to find evidence that other abilities did not work as expected. As an example, characters like the Chambermaid or Gambler could get odd results. Additionally, nobody will be safe from execution (e.g. Pacifist, Devil's Advocate), and characters like the Tinker will not randomly die that day.",
     "Gun for executions! The more executions, the better chance you have of getting a minion. Good players may be reluctant to execute anyone who isn't a Demon suspect as the death count can be unexpected and heavy in Bad Moon Rising, but it is worth it to remove powerful Minions like the Assassin or Mastermind from play before they can do too much damage. Combined with the one night reprieve your ability grants on successful execution, your ability should be plenty of incentive to be more aggressive than usual!",
     "Demons may be less likely to target you since they underestimate your power! Unless Minions are getting executed left and right, the Minstrel is likely to survive a little longer than other townsfolk without protections, simply because a Demon is going to be much more worried about an Exorcist or a Tea Lady surviving for another night. Take full advantage of this blind spot—hopefully by the time the evil team realizes what a danger you are, a Minion or two has fallen!",
     "If your evil team is a little more savvy, they may be keen to target you earlier, especially if the good team is zeroing in on some of the Minions. Keeping your identity under your hat for a few days can allow you to spring an unpleasant surprise on these clever sorts, since they won't know that you've blocked them from acting and exposed a Demon until nobody gets to act. Your unexpected death can also be an indicator that you were hot on the trail of a minion that the evil team really didn't want confirmed as such."
    ]
   },
   {
    "heading": "Bluffing as the Minstrel",
    "items": [
     "The Minstrel is a good passive or 'cover' bluff. There is not much you need to do other than remind people that you are the Minstrel every so often. Because it is easy, some good players will pretend to be the Minstrel to cover the fact that they are the Exorcist, for example. You can do the same.",
     "At least once per game, get the Demon to avoid killing at night. If no other deaths occur, this will simulate what occurs when a real Minstrel is in play and a Minion is executed. If you do this after a suspicious player is executed, not only do you confirm the group's suspicions in that player's nefariousness, but you also convince the group that they were drunk that night—which throws a huge spanner in the works for characters that rely on night-time information and feedback, such as the Exorcist, Chambermaid, Gambler and even the Moonchild.",
     "If you are claiming to be the Minstrel, and a fellow evil player is executed, having the Demon kill as normal that night is a great way to convince the group that the executed player was good. You may not even need to say anything more than the fact that you are the Minstrel—and let them figure the rest out themselves.",
     "Encourage executions—of players other than yourself and your Demon, of course.",
     "If a real Minstrel is in play, and you are the Demon, choose not to kill every so often so as to throw the Minstrel off the scent. If a Minstrel is assuming that the group just executed a Minion when they in fact executed a Townsfolk, then not only will that Townsfolk look evil, but the rest of the good players will assume they were drunk tonight (due to the Minstrel ability), even though they were completely sober."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Legion If Legion died by execution today, Legion keeps their ability, but the Minstrel might learn they are Legion."
    ]
   }
  ]
 },
 "ravenkeeper": {
  "revision": 3258,
  "flavour": "\"My birds will avenge me! Fly! Fly, my sweet and dutiful pets! To the manor and to the river! To the alleys and to the salons! Fly!\"",
  "ability": "\"If you die at night, you are woken to choose a player: you learn their character.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Ravenkeeper learns any player's character, but only if the Ravenkeeper dies at night.",
     "The Ravenkeeper is woken on the night that they die, and chooses a player immediately.",
     "The Ravenkeeper may choose a dead player if they wish."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the Ravenkeeper died tonight, wake them. They point at any player. Show the chosen player's character token to the Ravenkeeper. Put the Ravenkeeper to sleep.",
     "We advise you to discourage or even ban players from talking about what they are doing at night as they are doing it."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Ravenkeeper is killed by the Imp, and then wakes to choose a player. After some deliberation, they choose Ben. Ben is the Empath, and the Ravenkeeper learns this.",
     "The Imp attacks the Mayor. The Mayor doesn't die, but the Ravenkeeper dies instead, due to the Mayor's ability. The Ravenkeeper is woken and chooses Doug, who is a dead Recluse. The Ravenkeeper learns that Doug is the Scarlet Woman, since the Recluse is registering as a Minion."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "If the Demon knows you are the Ravenkeeper, they are very unlikely to kill you. It is to your benefit to bluff as a character who is a constant threat to the evil team, such as the Empath, Fortune Teller, Slayer, or Undertaker. Even bluffing as a good character that tends to be trusted by the good team (such as Chef or Washerwoman) can make you look like a trusted good player in the eyes of the Demon, and attract their attention at night.",
     "The Ravenkeeper gets some of the best information in Trouble Brewing. Think about whose character you would like to learn before each night falls. You won't want to make a hasty decision and choose wildly in the moment.",
     "Choosing living players in usually more beneficial than choosing dead players. If you learn a living player is good, you know not to execute them. If you learn a living player is evil, you know you shouldn't trust them! However, every so often, confirming that a dead player is good can be an enormous help. For example, confirming that a dead Washerwoman, Librarian, Investigator or Chef is telling the truth can help you verify their information, or picking a dead player you have suspicions about can confirm that an evil player is dead. That might even back up the Investigator or Fortune Teller.",
     "Beware of the Spy and the Recluse. If you believe a player is one of them, it is unlikely that you will learn their true character if you choose them, owing to their abilities to register as other characters.",
     "If you learn a player is the Drunk, then not only do you know that they are good, you can be reasonably certain that any information they gave to the group is wrong.",
     "Remember that you only get your information if you die at night. Getting killed during the day reveals nothing to you.",
     "Sometimes, sitting quietly and refusing to give any information can give you the air of a powerful threat without actually having to provide any justification for your bluff.",
     "You may want to tell the group that you are the Ravenkeeper first thing on the first day. This will almost guarantee that you are still alive on the final day, as the Demon will probably not kill you. This strategy means that you have more power in the late game (since living players may vote more than dead players), but you sacrifice the chance of gaining information by your death. Additionally, claiming Ravenkeeper is the sort of thing a Slayer or Undertaker might do early game, so it might just get you killed.",
     "If you get to use your ability by dying at night, tell the group you are the Ravenkeeper the following day. Your information will be immediately useful.",
     "If you see a good token, consider keeping that information private. If the Demon knows that you know that a player is good, that player becomes a much higher priority target, and you want the player you trust alive as long as possible.",
     "If you have told nobody that you are the Ravenkeeper, and you are still alive late in the game, then it is probable that a Spy is in play, telling the Demon who to attack. If you notice this happening, pay attention to who is whispering to whom."
    ]
   },
   {
    "heading": "Bluffing as the Ravenkeeper",
    "items": [
     "When bluffing as the Ravenkeeper, there are a few things you should keep in mind:",
     "The Ravenkeeper would wake only when they die during the night, not the day. They would wake up and choose a player, then be shown a character token.",
     "The Ravenkeeper is a fantastic bluff if you intend to pass the torch at some point to a Minion, or otherwise die protecting the Demon. Dying at night tends to make a player look good, and having information as a result of your death can allow you to throw blame, protect a fellow evil player, or make yourself look extremely trustworthy.",
     "Throwing blame allows you to point the finger at a good player as an evil one - casting doubt on them, their information, and who they trust.",
     "Alternatively you can back up the bluff of an evil player, confirming their identity and making them trustworthy for the good team. For example, if your Demon is claiming to be the Monk, you can claim to have chosen them and seen the Monk character token.",
     "An advanced technique is to claim they are in fact a different character than the one they have been claiming publicly. Your fellow evil player can then reveal they were lying all along, and you are actually correct! (Make sure your teammate knows you're going to do this, or can otherwise adapt on the fly!)",
     "Finally, you can back up a good player's claim, which will get them to trust you and work with you. For example, if you know a player is the Empath, claim you chose them and saw the Empath token.",
     "Don't know the identity of the player you are confirming? Claim that person is the Drunk. This will also cast doubt on their information, adding an extra layer of usefulness to the strategy.",
     "The Ravenkeeper is a fantastic bluff if you are trying to stay alive for the whole game. As the Demon will not want to kill a Ravenkeeper, you can claim that you are still alive in the late game because the Demon discovered your identity somehow (perhaps via the Spy, or just some good ol' fashioned eavesdropping).",
     "You only get information if you die, so be careful about who you choose to confirm. Dying as a Ravenkeeper usually takes some effort, and if you then appear to 'waste' that on a Chef that nobody doubts, you will look suspicious.",
     "The Ravenkeeper is a great bluff to fall back on in the event that your bluff as a different character falls apart. Bluffs like the Fortune Teller, Undertaker or Empath can all run into trouble if you don't appear to have the right information, but if you reveal you were the Ravenkeeper all along, suddenly your duplicity will make sense.",
     "Some powerful characters will openly bluff as your character to protect themselves. Revealing yourself as the \"real\" Ravenkeeper and allowing them to keep the bluff can help you build trust with a good player while finding ways to undermine their ability."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Leviathan Each night*, the Leviathan chooses an alive player (different to previous nights): a chosen Ravenkeeper uses their ability but does not die.",
     "Riot Each night*, Riot chooses an alive good player (different to previous nights): a chosen Ravenkeeper uses their ability but does not die."
    ]
   }
  ]
 },
 "sage": {
  "revision": 3767,
  "flavour": "\"These mountainous tomes guard the secret, I am sure of it! Twixt word and word, it lies in wait. More candles, boy! More ink! These notes may look arcane, but the infernal puzzle is revealing itself.\"",
  "ability": "\"If the Demon kills you, you learn that it is 1 of 2 players.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Sage knows nothing while alive, but if the Demon kills them, they learn who it is.",
     "The Sage only gets this information when killed by a Demon attack. Being executed does not count."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the Sage was killed by the Demon, wake the Sage. Point at two players, one who is the Demon that killed the Sage. Put the Sage to sleep.",
     "If the Sage dies early, you will probably want to show the Sage two alive players, which lets the evil team still have a slim chance of winning. If the Sage dies on the final night, feel free to show one alive and one dead player."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "During the second night, the Demon kills the Sage. The Storyteller points at two players, one of whom is the Demon.",
     "During the final night, the Demon kills the Sage, who is drunk. The Storyteller points at a dead player and one of the remaining three alive players. This information is incorrect.",
     "The Pit-Hag creates a Demon. Because of this, the Storyteller can arbitrarily kill characters tonight, so they decide that the old Demon dies and the Sage dies. Because the Sage died due to the Pit-Hag, not the Demon, the Sage does not wake to learn anything tonight."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Get killed by the Demon. Do it. By any means, and as quickly as possible. If the Demon kills you, you get fantastic information, so do whatever you can to make it happen. Pretend to be a character the Demon would want to kill, such as a Flowergirl or a Savant, or stay silent. Unlike the Ravenkeeper, who benefits more so when the Demon attacks them later in the game, you benefit most when the Demon attacks you earlier in the game. If the Demon attacks you on the first or second night (or in the first half of the game), then you will have enough days left to execute both suspects you learn might be the Demon.",
     "Reveal your information immediately if the Demon does kill you. The sooner the good team knows that you are the Sage, and that you know 1 of 2 players is the Demon, then the sooner you can figure out who the Demon is. If you wait until the final day to reveal your information (in the way that a Fortune Teller might wait until the final day to reveal that 1 or 2 still-living players are not the Demon), then you may still only know that the Demon is 1 of 2 players. Also, in this case, you will have to convince the good team that you are the Sage, and you may not have enough time left to do so.",
     "You can simply come out publicly as the Sage, in order to survive until the final day. If you believe that the group trusts you, telling the group that you are the Sage can be a great way to get the Demon to leave you alone, so that other players are killed at night, and other players are executed during the day. Having other players believe that you are good is crucial for this strategy to work. Surviving until the final day means that evil cannot automatically win by having all 3 players alive be evil, and it also means that the good team is choosing between 2 players to execute, not 3.",
     "If you die at night but didn't get any information, this is also great news! While you didn't get to find out who the Demon is, you know that the only way you can die at night but not be killed by the Demon is if you were killed by the Pit-Hag's arbitrary deaths, so you can confirm that to town."
    ]
   },
   {
    "heading": "Bluffing as the Sage",
    "items": [
     "The power of the Sage only becomes relevant on death, and is incredibly powerful. If you intend to follow a Sage bluff through to completion, you should be prepared to die. It's worth it—if the good team believes you, they'll spend two days executing the people you accuse, instead of your Demon! This can be especially effective if you are a Fang Gu (who may die unexpectedly by hitting an Outsider) or if a Pit-Hag is getting up to no good, causing random evil deaths.",
     "As an evil player, you probably want to stay alive for as long as possible to wreak maximum havoc. This can make a Sage bluff more tricky, since you'll have no 'information' to back up your claim without a death at night—but you can turn your survival into a weapon just like your death. Talk to a player early on (someone you know is good—especially potent if they're a powerful character claim like the Savant or Flowergirl), and admit to being the Sage. Later, when the town is suspect of you, tell them you revealed your identity to exactly one person, and accuse them of either being the Demon and avoiding killing you, or feeding the Demon information about your role!",
     "If you're bluffing as an information role and people are starting to notice that your information is not adding up, consider dropping that bluff and coming out as the Sage instead. Your confusing information will be revealed as not true, but the good team will hopefully think you were only lying for a good cause (to get the Demon's attention), and leave you alone."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Leviathan Each night*, the Leviathan chooses an alive good player (different to previous nights): a chosen Sage uses their ability but does not die.",
     "Recluse The Recluse might register as the Demon to the Sage.",
     "Riot Each night*, Riot chooses an alive good player (different to previous nights): a chosen Sage uses their ability but does not die."
    ]
   }
  ]
 },
 "tealady": {
  "revision": 3826,
  "flavour": "\"If you are cold, tea will warm you. If you are too heated, tea will cool you. If you are depressed, tea will cheer you. If you are excited, tea will calm you.\"",
  "ability": "\"If both your alive neighbors are good, they can't die.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Tea Lady protects her neighbors from death... as long as they are good.",
     "If both alive neighbors of the Tea Lady are currently good, those neighbors cannot die. The Demon cannot kill them, nor the Godfather, nor the Gossip. If they are executed, they do not die. The only exception is the Assassin, who can kill someone protected from death.",
     "The Tea Lady's alive neighbors are the two alive players closest to the Tea Lady—one clockwise and one counterclockwise. Skip past any dead neighbors.",
     "However, if either alive neighbor is evil, or both are, then the Tea Lady does not protect her alive neighbors. If an evil player dies and the Tea Lady is now neighboring two good players, then neither can die."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If both alive neighbors of the Tea Lady are good, mark those neighbors' character tokens with the Tea Lady's CANNOT DIE reminders. If either alive neighbor of the Tea Lady is evil, remove these reminders. Update these reminders immediately based on this condition throughout the entire game (such as if a player's alignment changes).",
     "If a player marked CANNOT DIE would die, they remain alive. If a player marked CANNOT DIE is executed, declare that the marked player is executed but remains alive. (Do not say why.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Tea Lady starts the game neighboring the Mastermind and the good Goon. The Mastermind is executed and dies. Now, the Tea Lady's alive neighbors are the good Goon and the Courtier. The Demon attacks the Courtier, but the Courtier remains alive. Later, the Goon turns evil, and the Demon attacks the Courtier again. This time, the Courtier dies.",
     "The Tea Lady's alive neighbors are a good Matron and a good Judge. The Matron is exiled but remains alive."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Tea Lady is a powerful protector, but is vulnerable themselves. Deciding when and who you should reveal to will decide the strategies that you implement for each game moving forward. Revealing right away can help you coordinate executions on your neighbors early (best case scenario: confirming two good players), but will expose you to the evil team. Staying quiet or playing cautiously can make it harder to confirm information, but you will survive longer and could trick the Demon into targeting your protected neighbors, wasting a precious kill. There's no right or wrong way to play—judge for yourself which strategy will play out best for the game you are in!",
     "Execute your neighbors! If both your neighbors are good, they cannot die. The quickest and easiest way to test this is to execute—if they don't die, there's a good chance that it was your ability that saved them. Avoid characters who have immunity to execution normally (e.g. Sailor, Fool) as they will muddy the waters. You should also be cautious of the Devil's Advocate, who could mistakenly trick you into believing that an evil neighbor is actually good by timing their ability with your execution. Finally, be aware of the Pacifist—while they're alive, the Storyteller may choose to spare any good executees, which is indistinguishable from your ability activating.",
     "You can also choose not to be proactive at all—instead, reveal nothing and wait to see how it plays out! This gives you the security of the Demon not knowing who you are for certain, which can grant advantages to you based on the composition of your neighbors. If you have two good neighbors for example, the Demon might attack them at night in their ignorance. For any other scenario, you must have at least one evil neighbor, which you will know for sure if any of your neighbors die, and can then choose to reveal once you have a suspect in mind. (Particularly potent versus characters like the Zombuul, who might choose to 'die' early, not realizing that you are their neighbor and they should not be able to!)",
     "Build trust with your neighbors. Even before they have been confirmed as good, you should be encouraging them to work with you—after all, if they can prove that they're both good, then you can trust that your ability will be active and protecting them. In smaller games where executions are more precious, this can be critical in helping you rally the good team without necessarily having to spend time killing your neighbors to prove they are good.",
     "Whatever strategy you use, you can switch it up every time a neighbor dies, particularly if you believe that neighbor was the evil one. Your ability extends around to the closest living players, so every time you lose a player, you gain a player, and this time you may actually have two good neighbors! Beware though—as the game goes on, the chances of you acquiring an evil neighbor will get higher and higher. In the final days, you probably should assume that someone near you is evil unless you have strong evidence to the contrary."
    ]
   },
   {
    "heading": "Bluffing as the Tea Lady",
    "items": [
     "If both your living neighbors are good, do your best to get one or both of them executed. If the good team believes that you are the Tea Lady, they will usually be keen to execute your neighbors to gain information on their alignment. Keep doing this, if you can, until you run out of good living neighbors.",
     "If 1 or both of your living neighbors are evil, it is best to play it safe and campaign to keep your living neighbors alive. The good team wants to kill the Demon more than they want to kill willy-nilly, so you have some leeway.",
     "Choosing when to reveal that you are the Tea Lady is crucial. If you reveal too early, the good team may wonder why you are still alive after 4 or 5 nights of the Demon killing other players. If you reveal too late, the good team may be suspicious that you were being too silent. Find the sweet spot in the middle.",
     "If a Devil's Advocate is in play, get them to pick one of your living neighbors, then execute that player the following day. That will look exactly like you are the Tea Lady, whose ability has saved a good player. If you use this strategy, make sure that looking good is actually what you want. If you look like the Tea Lady, and you convince the group that both your living neighbors are good too, then the good team will be keen to execute anybody except the three of you.",
     "If the group believes you are the Tea Lady, you need to direct the executions in way that is helpful to you. Chewing through players and getting closer and closer to the Demon can be dangerous. It is usually better to execute clockwise, if the Demon is close to you in an anti-clockwise direction, and to execute anti-clockwise if the Demon is close to you in a clockwise direction."
    ]
   }
  ]
 },
 "mayor": {
  "revision": 3858,
  "flavour": "\"We must put our differences aside and cease this senseless killing. We are all taxpayers after all. Well, most of us.\"",
  "ability": "\"If only 3 players live & no execution occurs, your team wins. If you die at night, another player might die instead.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Mayor can win by peaceful means on the final day.",
     "To survive, the Mayor sometimes \"accidentally\" gets someone else killed. If the Mayor is attacked and would die, the Storyteller may choose that a different player dies. Nobody learns how they died at night, just that they died.",
     "If there are just three players alive at the end of the day, and no execution occurred that day, then the game ends and good wins.",
     "Travellers count as players for the Mayor's victory, so must be exiled first. Remember that exiles are not executions.",
     "Fabled don't count as players for the Mayor's victory, as the Storyteller isn't a player.",
     "If the Demon attacks the Mayor, and the Storyteller instead chooses a dead player, the Soldier, or a player protected by the Monk, that player does not die tonight."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During the night, if the Mayor would die, you choose if the Mayor actually dies, or if the Mayor remains alive and another character dies instead—put the Demon's DEAD reminder token by that character token instead of the Mayor, and put a shroud on that character token instead of the Mayor.",
     "At dawn, declare that the player marked DEAD died at night. (Do not say how they died.)",
     "At dusk, if exactly three players are alive and no player was executed today, declare that the game ends and good wins.",
     "We recommend you keep the Mayor alive until the final day, since it is most fun for the players that way. On rare occasions, if the group is overwhelmingly convinced early in the game that the Mayor is the Mayor, let the Mayor die so that evil has a chance to win.",
     "In TROUBLE BREWING, the Mayor's phrase \"your team wins\" will always mean \"good wins\" because the Mayor is always good. In other editions, an evil Mayor means \"evil wins\" instead."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Imp attacks the Mayor. The Storyteller chooses that the Ravenkeeper dies instead. The next day, there are three players alive. There are no nominations for execution today. Good wins.",
     "Five players are alive, including two Travellers. Both Travellers are exiled, and the vote is tied between the remaining players. Because a tied vote means neither player is executed, good wins."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Your power activates on the final day, when just three players are alive. You may not know who the Demon is, but you can definitely win by not executing. Do whatever you can to convince the group that you are the Mayor. Everything. If the good team believes you, they will either not nominate anybody, or will deliberately tie votes so that no execution occurs.",
     "It is often best not to reveal that you are the Mayor until late in the game. If you reveal early, the Demon may spend night after night trying to kill you, and the Storyteller may let that attempt succeed.",
     "You might want to tell people that you're the Mayor. Winning the game with your ability requires trust from your fellow players, and being open and honest is a fine way to acheive that trust.",
     "When a character that's an unlikely target for the Demon to pick dies at night, such as the Butler, this may be an indication that you were attacked instead. When convincing other players that you are the Mayor, you can use this as evidence.",
     "Once the Demon attacks you and somebody else dies, they will know for sure that you are the Mayor. At the very beginning of each morning, if a particular player looks surprised and confused, they are likely to be the Demon!",
     "If you intend to use your ability to win the game by not executing, do everything you can to make sure you are not actually the Drunk. Spend the game listening to other players, and verifying that any Outsiders are actually Outsiders. If you think a Drunk is in play, you will need to figure out who it is, because if it is you, and you don't execute on the final day, evil wins. Similarly, if the only other players alive are the Imp and the Poisoner, then you will certainly be poisoned. You will need to make sure that the Poisoner is dead before using your Mayor ability."
    ]
   },
   {
    "heading": "Bluffing as the Mayor",
    "items": [
     "The Mayor would never wake at night. You would never learn if you were targeted and caused another player to die instead.",
     "The Mayor has a good reason to survive at night, which you can use to explain your longevity as other players die. This makes it a great bluff for a Demon in particular.",
     "Come out to a few players in private early on in the game, so that when you eventually reveal you have some backup that you're not just coming out with this claim out of nowhere.",
     "The Mayor is a fantastic fallback if another bluff doesn't work out. Coming out on the final day as the Mayor who was \"in hiding\" can alleviate suspicion that you may have come under if your Fortune Teller information wasn't adding up.",
     "Deliberately setting up a kill of a character that isn't 'optimal' can be used as evidence for a Mayor being in play. For example, you can target a Recluse, or a Washerwoman who has already given their information; both are normally low priority for the Demon, and so you can argue that this was a redirected kill from your ability.",
     "As a good player, bluffing as the Mayor can get the Demon to target you, since they will either suspect you are a more powerful character bluffing as the Mayor to survive, or they just want to confirm the existence of a Mayor overall.",
     "Good players are more likely to risk winning with the Mayor if they have no better leads. Coordinate with your evil team to keep confusion high so that on the final day, good does not feel like they have a clear path to victory.",
     "If you are nominated on the final day, don't despair! Unlike a regular bluff where you must beat the votes against you, a Mayor can call for the town to tie the vote instead, since that will cause no execution, allowing the Mayor ability to activate normally."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Leviathan If the Leviathan and the Mayor are alive on day 5 & no execution occurs, good wins.",
     "Riot The Mayor may choose to stop the riot. If they do so when only 1 Riot is alive, good wins. Otherwise, evil wins."
    ]
   }
  ]
 },
 "fool": {
  "revision": 3816,
  "flavour": "\"...and the King said 'What?! I've never even owned a pair of rubber pantaloons, let alone a custard cannon!' Ho-ho! Jolly day!\"",
  "ability": "\"The 1st time you die, you don't.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Fool escapes death... once.",
     "The first time the Fool dies for any reason, the Fool remains alive. They don't learn that their ability saved their life.",
     "If another character's ability protects the Fool from death, the Fool does not use their ability. Only the time that the Fool would actually for realsy bona fide be dead does the Fool's ability trigger."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the Fool would die, they remain alive. (But they die if they are drunk or poisoned.) If the Fool was executed, declare that the player was executed but remains alive. (Do not say why.)",
     "Either way, the Fool loses their ability—mark them with the NO ABILITY reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "On the first day, the Fool is executed but remains alive. On the fourth day, the Fool is executed again. This time, they die.",
     "The Demon attacks the Fool, who remains alive. Nobody dies that night. The next day, the Fool is executed by the Judge and dies.",
     "The Demon attacks the Fool, who is protected by the Tea Lady. The Fool remains alive and keeps their ability. Later, after the Tea Lady has died, the Demon attacks the Fool, who is now protected by the Innkeeper. The Fool remains alive and keeps their ability. Later, after the Innkeeper has died, the Demon attacks the Fool, who remains alive again but uses their ability, so next time they will die."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Fool is one of a few characters that can breathe a little easy in Bad Moon Rising, as their ability spares them (at least once) from the pile up of deaths. This doesn't mean that you should rest on your laurels, however—a proactive Fool can drive the evil team mad with bluffs, protecting their good teammates, and wasting a precious Demon kill with their power. Who will get the last laugh? That's up to you!",
     "Your ability keeps you safe from death... once. You can lean on this to guarantee your long term survival throughout the game, but another option is to get the Demon to target you deliberately with bluffs. Claim to be an Exorcist or a Courtier, and inexperienced Demons may just take aim at you in a panic, wasting their kill for that night. This is also an effective strategy against a Po or Shabaloth, both Demons who win by slaughtering the town as quickly as possible. If they choose to kill you instead of a different good player, that's two good players still standing the next day!",
     "Your ability is more useful if it triggers at night, blocking a Demon's kill or other reckless deaths. Just because you are safe from execution doesn't mean that you should be rushing to the gallows!",
     "If you are really coming under suspicion from the good team, you can prove yourself by being executed. Since you will fail to die, this is a pretty decent indicator you are who you claim you are. This is effectively giving up your night protection to give the good team peace of mind, and is not definitive proof (savvy players will point out that a well-timed Devil's Advocate's action achieves the same effect), but your willingness to sacrifice yourself may sway the hearts of the town... and hopefully get an overzealous Exorcist or Chambermaid off your back.",
     "Try to deduce when you have been targeted at night by tracking the patterns of deaths. For example, if you have seen two deaths every night for the entire game, and then suddenly there's one death instead... it's possible that a Shabaloth tried to munch you and you got away by the seat of your pants. Knowing when you might be vulnerable allows you to adjust your strategies to become more or less of a target as feels necessary.",
     "If you have the trust of a good player who would really prefer not to die at night, you can take over claiming to be their character. For example, a Pacifist might want people to know they're in play, but not expose themselves to the Demon... so you can claim on their behalf instead! If the Demon hits you, the Pacifist lives for another day!",
     "If you die early or unexpectedly, you should be on the lookout for an Assassin or Pukka. The Assassin will be able to bypass your protection and kill you, while the Pukka poisons you, causing it to simply malfunction. Both of these are deadly characters, and knowing they are in play early can be a huge boon for the good team, even if it came at the expense of your death. (Note: You should also rule out that you were targeted by a Sailor, which is less deadly to the good team, but still could be why you died when you thought your protection was still active).",
     "You can still be protected by other means—the Tea Lady, Innkeeper, Pacifist and even Devil's Advocate can also spare you from death. If you get lucky and gain any extra protection on top of your own power, take advantage! Taunt the evil team a bit! What could go wrong?"
    ]
   },
   {
    "heading": "Bluffing as the Fool",
    "items": [
     "If you are good, bluffing as the Fool can be incredibly useful! Characters such as the Exorcist, Chambermaid, Courtier, Innkeeper and others, all want the Demon to attack other players instead. Most Demon players will want to avoid attacking a Fool.",
     "If you are evil, the Fool is an easy bluff to have as a backup bluff if your initial bluff falls flat. You can even bluff as both the Fool and a different character! The evil team won't know which one you are! The Fool is such a great character for all good players to bluff as, that it makes it a super flexible and super easy character for evil players to bluff as. Go nuts.",
     "If you are bluffing as the Fool publicly, foolish new players may try to execute you to 'prove' your identity. This strategy may seem useful, and it sometimes is, but most of the time, executing a real Fool simply de facto kills a good player the following night. Most Fools are at their best by attracting a Demon kill. If the players argue that you should be executed, argue back! The Fool's ability is best served at night.",
     "If a Devil's Advocate is in play, they can simulate a Fool ability activating on execution. If protected by the Devil's Advocate you can survive that single execution... but you'll need to coordinate in order to get the timing right.",
     "If a fellow evil player is bluffing as the Fool, don't kill them! Even if you are the Demon, or a Minion such as the Assassin or the Godfather, it can often be useful to kill a Minion at night in order to convince the good team that they are good. However, if you do this to the Fool, it will have the opposite effect. Avoid killing evil fake Fools."
    ]
   }
  ]
 },
 "virgin": {
  "revision": 3863,
  "flavour": "\"I am pure. Let those who are without sin cast themself down and suffer in my stead. My reputation shall not be stained with your venomous accusations.\"",
  "ability": "\"The 1st time you are nominated, if the nominator is a Townsfolk, they are executed immediately.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Virgin is safe from execution...perhaps. Players that nominate the Virgin usually die.",
     "If a Townsfolk nominates the Virgin, then that Townsfolk is executed immediately. Because there can only be one execution per day, the nomination process immediately ends, even if a player was about to die.",
     "Only Townsfolk are executed due to the Virgin's ability. If an Outsider, Minion, or Demon nominates the Virgin, nothing happens, and voting continues.",
     "The Virgin's ability is powerful because if a Townsfolk nominates them and dies, then both characters are almost certainly Townsfolk.",
     "After being nominated for the first time, the Virgin loses their ability, even if the nominator did not die, and even if the Virgin was poisoned or drunk."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the first player to ever nominate the Virgin is a Townsfolk, immediately declare that the nominating player is executed. That player dies—put a shroud on their character token in the Grimoire. The Virgin loses their ability—put the Virgin's NO ABILITY reminder token by the Virgin token. End the nomination process and proceed to the night phase. (No one else can be executed today.)",
     "If the first player to ever nominate the Virgin is not a Townsfolk, continue the vote as normal. The Virgin loses their ability—put the Virgin's NO ABILITY reminder token by the Virgin token."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Washerwoman nominates the Virgin. The Washerwoman dies, and voting ends.",
     "The Drunk, who thinks they are the Chef, nominates the Virgin. The Drunk remains alive, and the Virgin loses their ability, because the Drunk is an Outsider, not a Townsfolk. Players may now vote on whether or not to execute the Virgin.",
     "A dead player nominates the Virgin. The dead, however, cannot nominate. The Storyteller declares that the nomination does not count. The Virgin does not lose their ability."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "You are one of the few Townsfolk in the game that can be absolutely confirmed as good. If a player is executed for nominating you, that is absolute and undeniable proof that you are the Virgin.",
     "Characters who have received their information or have used their ability already (like the Washerwoman, Investigator or Slayer) are great choices to encourage into nominating you. Not only will they and their information be validated by their death, but they don't lose out on gaining any more information as the game continues.",
     "Characters like the Undertaker, Fortune Teller or even Empath are great choices if they have received a little information and want to confirm they are good, or if they are under suspicion and want to remove themselves as a potential Demon.",
     "An Outsider who nominates you will not be executed. Your ability requires your nominator to be a Townsfolk, not merely good.",
     "Don't like any of your potential suitors? You can nominate yourself and trigger your ability, proving you are the Virgin! This can prevent an evil Minion or hapless Outsider from wasting your ability.",
     "Once your ability activates, the nominator is immediately executed, ending the day (even if someone else had the votes and was due to be executed). Using this strategically can allow you to block an execution from happening in addition to proving yourself as good.",
     "If you are known to be the Virgin but haven't used your ability yet, you are a prime target for death or poisoning. Using your ability early minimizes this risk and allows you to be a rally point for the good team to work around.",
     "Waiting a couple of days before announcing that you're the Virgin can give you a chance to decide who should nominate you. A player being proven good, a few days into the game, can completely unravel an evil narrative.",
     "Not claiming to be the Virgin until you get nominated can be a powerful strategy to uncover an evil player who is claiming to be a Townsfolk, but might not be willing to nominate you if you were to claim to be the Virgin.",
     "If you can find a player that is claiming to be the Monk, convince them to protect you every night. Since you no longer have to fear death in the night, you can always wait another day to get somebody to nominate you.",
     "If your ability doesn't activate, this can mean a few things:",
     "The person who did the nominating is evil! Evil players can nominate the Virgin so that your ability does not activate, leaving you unable to be confirmed and throwing you both into doubt.",
     "The person who nominated is an Outsider. This includes the Drunk, who thinks they are a Townsfolk.",
     "You are in fact the Drunk or poisoned, so you have no ability.",
     "Your ability only triggers the first time you are nominated. Even if you were poisoned or nominated by a non-Townsfolk, your ability is already spent, and you can no longer cause an execution from your ability.",
     "Beware the Spy! It is the only evil character that can activate your ability, since it registers as a Townsfolk."
    ]
   },
   {
    "heading": "Bluffing as the Virgin",
    "items": [
     "You would never wake during the night. Pay attention to who is the first person to nominate you; it's only the first nomination that counts.",
     "A good player will never be executed due to nominating you. This means that when you are nominated, one of you will look evil, or at least like the Drunk. If you can, get a player that the group is suspicious might be evil to nominate you. This way, if they are believed to be evil, you will be believed to be good.",
     "If a Virgin is nominated, but either player is the Drunk, the Virgin ability does not trigger, since either the Virgin is the Drunk (not the Virgin), or the nominating player is an Outsider (not a Townsfolk). When nobody dies after nominating you, you can usually make a strong case that one of you is the Drunk. This has the added benefit of any real Drunk going undetected by the group, or an Outsider, perhaps even a Saint, being executed because the good team think there are too many Outsiders in play.",
     "If you are a Minion, you can get your Demon to nominate you and then bring suspicion on yourself. The more evil you look, the less evil the Demon looks, since your Demon will be the 'victim' of your bluff, and players will be more inclined to trust them.",
     "Beware bluffing as the Virgin if a real Virgin is in play. If you have told the group that you are the Virgin, and the real Virgin proves themself by getting a Townsfolk executed, you can not possibly be the Virgin. You will need to get an evil character to nominate the real Virgin so that this doesn't happen, so the good team remains confused about who the real Virgin is.",
     "Bluffing as the Virgin, being nominated, then continuing to live afterwards, is a great opportunity to come up with another bluff. Claiming that you are actually the Undertaker, or the Monk for example, can be believable even if you claimed to be the Virgin for the first day or two. Since the Demon will usually rather not kill a Virgin that is under suspicion of being evil, and instead want to kill an Undertaker, or a Monk, then 'lying about who you were temporarily' can be very believable.",
     "If you are confident that the group believes you are the Virgin, then insist that the player who is the most dangerous to you be the one to nominate you! They will look evil when you don't die. For example, if an Empath is giving the evil team a lot of trouble, you can insist that they nominate you, which will discredit them.",
     "Bluffing as the Virgin can be particularly potent if you are a Minion, since a good team who believes that either you or the person who nominated you is evil might spend two days executing both of you and not executing your Demon."
    ]
   }
  ]
 },
 "pacifist": {
  "revision": 3828,
  "flavour": "\"Distrust all in whom the impulse to punish is powerful.\"",
  "ability": "\"Executed good players might not die.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Pacifist prevents good players from dying by execution.",
     "When a good player is executed, the Storyteller chooses whether they die or live.",
     "As always, when abilities like this function in obvious ways, the group is not told why something has happened, only what has happened. The group learns that an execution succeeded, but that the executed player did not die—that is all.",
     "If a player is executed and remains alive, that still counts as the execution for today. No other nominations may happen."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If a good character is executed, declare either that they die or they remain alive. (Do not say why.) Then, begin the night phase. (Whether the player lived or died, this was the one execution for the day.)",
     "Triggering the Pacifist ability once per game is usually about right. You can trigger it more if you feel it is appropriate. On rare occasions, to make the Pacifist look suspicious, you can never trigger it."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Innkeeper is executed but remains alive because of the Pacifist.",
     "The Pacifist is in play. Good is winning. Even after seven days, and five good players executed, the Pacifist ability has not saved anybody.",
     "The Pacifist is in play. Evil is winning. The Lunatic is executed but remains alive. The next day, the good Professor is executed and dies, because the Pacifist is drunk. The next day, a good Bishop is exiled and dies, because the Pacifist saves people from execution, not exile. The next day, the Pacifist is executed but remains alive because of the Pacifist."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Don't come out! Your ability keeps good players safe (at the Storyteller's discretion), and the evil team will want to remove you from play as soon as possible. Bluff as something undesirable to kill, like a Fool or a Goon, and hold that line until you have very good reason to reveal who you are.",
     "You should always come out eventually, but how you choose to do so is up to you. For example, you may know a player you trust 100% is good, and reveal to them early and secretly. If your ability saves someone later, they will know immediately it was you. If you don't have someone you trust that much, then simply play carefully until you die, or until it's late enough in the game that people need to know who you are anyway.",
     "Your ability is more potent in the late game, so survive as long as you can. The Storyteller is simply more likely to save a good player at a critical juncture as the game comes to a climax than they are to rescue someone from the town's bloodthirst on the first day. Simply put, the longer you live, the better chance you will have of saving someone, so take whatever action you feel is necessary to make that happen... within reason.",
     "Wait for your ability to trigger before making any sort of reveal. Seeing someone be saved from execution unexpectedly will prime the good team to believe you are in play anyway, whereas revealing early and then seeing your ability activate may lean them towards believing some shenanigans are at play.",
     "There are lots of reasons people may not die, so don't immediately assume it was you. Jumping the gun and coming out when in reality, a Sailor, Fool or Tea Lady's neighbor has just been saved from execution will paint a big target on your back, particularly if it is still early in the game.",
     "The Devil's Advocate is your worst enemy—capable of mimicking your ability and protecting their evil cohorts on top of that. Thanks to how similar your abilities are, the Pacifist is a popular bluff for this devious Minion—tread carefully if you think one is in play, and in general try to avoid giving the good team a reason to succumb to the paranoia that you're trying to trick them."
    ]
   },
   {
    "heading": "Bluffing as the Pacifist",
    "items": [
     "Either stay silent initially, or use the Pacifist as a backup bluff. Most Pacifists wait for several days before revealing that they are the Pacifist, so it will look perfectly normal. Alternatively, if the character bluff that you are attempting isn't going so well, switch to the Pacifist later in the game, or when put in the hot seat.",
     "If a player is executed and does not die, immediately claim to be the Pacifist! The good team will probably begin to put together the pieces of the puzzle as to why that player didn't die, but in the meantime, you look extremely trustworthy. Even if the good team figures out the nature of the player's survival (due to such things as the Fool, Tea Lady, Devil's Advocate, or Sailor), you'll still look trustworthy, as that has not invalidated your bluff.",
     "If you survive to the end and nobody has been saved from execution, blame the Storyteller. Sometimes, when the good team is winning by a significant margin, the Storyteller will not activate the Pacifist ability at all to give the evil team a chance. This is a perfectly reasonable, although uncommon, thing to happen, so claiming that the Storyteller has made this decision is reasonable. Of course, if you are actually a Minion, and keen to die on the final day instead of your Demon, do your best to either ignore this argument, or make it very poorly."
    ]
   }
  ]
 },
 "butler": {
  "revision": 3857,
  "flavour": "\"Yes, sir... No, sir... Certainly, sir.\"",
  "ability": "\"Each night, choose a player (not yourself): tomorrow, you may only vote if they are voting too.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Butler may only vote when their Master votes.",
     "Each night, the Butler chooses a player to be their Master. This may be the same player as last night or a different one.",
     "If the Master has their hand raised to vote, or if the Master's vote has already been counted, the Butler may raise their hand to vote.",
     "If the Master has their hand down, signaling that they are not voting, or if the Master lowers their hand before their vote is tallied, the Butler must lower their hand too.",
     "It is not the Storyteller's responsibility to monitor the Butler. They're responsible for their own voting. Deliberately voting when they shouldn't is considered cheating.",
     "Because exiles are never affected by abilities, the Butler can vote freely for an exile.",
     "Dead players may only raise their hand to vote if they have a vote token. If the Butler chooses a dead player as their Master, this still applies.",
     "The Butler is never forced to vote.",
     "The Butler's vote may be tallied by the Storyteller before or after their Master's. Seating position is not important."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Butler. They point at any player. Mark this player with the MASTER reminder token. Put the Butler to sleep.",
     "During a nomination, the Butler may only have their hand raised to vote if the Master has their hand raised to vote or if the Master's vote has already been counted.",
     "If the Butler accidentally votes illegally, tally the Butler's vote anyway. If you don't, the total will be less than it should be, and all players will know which player is the Butler, which is unfair for the evil team. Mistakes happen. Just play on and have a private chat later."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Butler chooses Abdallah to be their Master. Tomorrow, if Abdallah raises his hand to vote on an execution, then the Butler may too. If not, the Butler may not raise their hand.",
     "A nomination is in progress. The Butler and their Master both have their hands raised to vote. As the Storyteller is counting votes, the Master lowers their hand at the last second. The Butler must lower their hand immediately.",
     "The Butler is dead. Because dead players have no ability, the Butler may vote with their vote token at any time."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The player who you choose as your \"Master\" is very important. Your vote still counts as much as a normal vote, it is just that you will not be able to vote at all if your Master has their hand down. So, spend a good deal of time listening, and being involved in figuring out which players are good. If your Master is evil, you will only be voting at times when it is unhelpful to you. If your Master is good, then you may be voting at times when it can actually be helpful. Find a good Master, and stick with them.",
     "If you tell your Master that you have selected them, they will often vote under the assumption that you will be voting with them. Observing how your Master wants you to vote can give you some hints as to whether your Master is good or evil. An evil Master may encourage you to vote for players that seem trustworthy.",
     "Even though you may not vote unless your Master has their hand up to vote too, you do not have to vote just because they do. Remember to only vote for players you truly believe are evil, or otherwise deserve it!",
     "The player you choose as your Master will usually trust you, and want to keep you alive. After all, you are in their power! It is in their best interest to help you survive, so building up that trust may come in handy if anybody nominates you for execution.",
     "You can choose a dead player as your Master, but do this carefully—as dead players only have one remaining vote, they may not use it for a while, meaning that you might not be able to vote at all.",
     "If particular other players think that you are evil, and want to execute you, you can often win their support by promising to be their Butler tonight. If you ask them not to nominate or vote for you today, and in return you will choose them as your master tonight, they will often agree, and keep you alive.",
     "You may choose a dead player to be your Master. Sometimes, you will do so without intending to, if you and the Imp choose the same player. If this happens, you might find it hard to vote that day, but if you know tomorrow will be the last day, it can be beneficial to tie your vote to that of someone you trust to vote for the Demon—perhaps the Librarian who saw you, or else the Virgin whom you all know to be good?",
     "This is not a tip, but a word of warning: the onus is on you as a player to remember your ability. You may not under any circumstances vote if your Master didn't. The Storyteller will still count your vote, but by voting when your ability doesn't allow you to, you have broken the rules of the game. If this happens at a time when it doesn't affect the game, usually your Storyteller and fellow players will understand, but it's nonetheless important to only vote when you're allowed to."
    ]
   },
   {
    "heading": "Bluffing as the Butler",
    "items": [
     "You would wake each night, including the first night, and select a player. The day after, you would only be allowed to vote if that player is also voting.",
     "Nobody suspects the Butler! It's silly, but it's true; since you don't seem like much of a threat and it is easy for you to associate yourself with good players, the Butler is a great bluff for good and evil players alike.",
     "You don't have to stick to a single Master, but choosing one player repeatedly will help you build trust with that individual more easily.",
     "Giving your vote to a good player is a great way to get them to trust you in the absence of other evidence. People like it when you trust them, and the act of making someone your Master is a great way of building trust. Alternatively, you can tie your vote to a fellow evil player, giving you a great reason to be talking to that player and trusting them... and if they get found out, you look like you were tricked!",
     "You can actually vote freely, but nobody else will know that. Players who think they are your Master tend to view your vote as a bonus to their own, rather than you operating independently of them. You can take advantage of this expectation to make the good team think they have greater numbers than they actually do, and catch them off guard with a betrayal vote at the perfect moment.",
     "If you really need to vote but have aligned yourself with a persnickety Master, you can just \"vote\" with another Master and claim that you swapped Masters secretly. Beware—this may upset your original Master!",
     "You can retroactively decide who your Master was each day. Pay attention to who's voting with you, then when asked who your Master was, name someone who voted with you. If you don't remember who that was, don't worry about it—if you can't remember who voted for what, the good team probably can't either.",
     "You can coerce your Master into voting for the player(s) you want them to vote for, by threatening to choose a different Master if they don't let you vote for the players you want to vote for."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Cannibal If the Cannibal gains the Butler ability, the Cannibal learns this.",
     "Organ Grinder If the Organ Grinder is causing eyes closed voting, the Butler may raise their hand to vote but their vote is only counted if their master voted too."
    ]
   }
  ]
 },
 "goon": {
  "revision": 3813,
  "flavour": "\"Yes boss. I explained fings real good to dat geezer. He don't want me explain it again. Nah boss, I don't need no doctor—it's only a knife wound. Be right come mornin'\"",
  "ability": "\"Each night, the 1st player to choose you with their ability is drunk until dusk. You become their alignment.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Goon is immune to other characters at night, but keeps changing allegiances.",
     "Each night, the first time a player wakes to use their ability and chooses the Goon, that player becomes drunk immediately. Their ability does not work tonight, nor the next day.",
     "Later on the same night, if another player wakes to use their ability and chooses the Goon, their ability works as normal.",
     "The Goon cannot make a player drunk unless the player chose the Goon. The Storyteller choosing the Goon due to an ability, such as the Grandmother's, doesn’t count.",
     "As soon as the Goon makes a player drunk, the Goon changes alignment to match theirs. The Goon still changes alignment, and makes the player drunk, if the player choosing the Goon was already drunk or poisoned.",
     "If chosen by the Assassin, the Goon dies but still turns evil."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "At night, if a player chooses to use their ability on the Goon and nobody is marked with the Goon's DRUNK reminder, this player immediately becomes drunk—mark them with the DRUNK reminder. Finish resolving this player's ability and put them to sleep. If this player's alignment is different from the Goon's alignment, rotate the Goon's character token—right side up for good, upside-down for evil—to match this player's alignment, then wake the Goon, give them a thumbs-up or a thumbs-down (indicating their new alignment), then put the Goon to sleep.",
     "The next dusk, the player that the Goon made drunk becomes sober—remove the Goon's DRUNK reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Courtier chooses the Goon. The Goon turns good, and the Courtier becomes drunk.",
     "The Shabaloth attacks the Goon, then the Gossip. Since the Shabaloth became drunk as soon as they chose the Goon, neither player dies tonight, and the Goon turns evil. The next night, the Shabaloth attacks the Gambler then the Goon. The Gambler dies, then the Shabaloth becomes drunk again. The Goon is still alive and still evil.",
     "The Chambermaid chooses the Goon and the Minstrel, and learns a \"1\" because the Chambermaid is drunk.",
     "The Tea Lady neighbors the good Goon and the Tinker. The Tinker is executed but does not die. The next day, the Goon is evil. The Tinker is executed again and dies."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Goon is in an interesting position compared to other players, as you can never be quite sure what team you'll be playing for until the very end. It is to your advantage to sit quietly, bluff as something else, and see how the game unfolds—your alignment switches will give you a ton of info, and you'll be in a good position to aid your team near the end of the game... no matter what side you're on.",
     "Alternatively, and especially if you turn evil early—just come out! Letting both teams know you're in play can get them to fight for your allegiance, which is always entertaining. This also has the effect of letting players on both sides know that targeting you is a bad option... if that's something you'd like to get across. Note that this can be risky if you have a bloodthirsty town keen for executions—they could simply kill you for the crime of maybe being evil. You can try to stay their hand though—point out that once you're dead, your alignment is locked in since you will lose your ability, but if they let you live? Well, they can always turn you good again!",
     "It is unlikely that you will die at night. Thanks to your powerful ability, other character's abilities will malfunction before they even get close—this is true even of the Pukka, who malfunctions before they can poison you. (Beware the Assassin though, who trumps you—the evil team can remove you if you annoy them too much!)",
     "As you approach the end of the game, the alignment you currently are is probably the team you will be winning or losing with. If you are good, this means it is time to help—reveal who you are and give out your information! If your alignment switched on certain nights, that can be indications of when abilities failed, and can expose evil players using your silence as a safe space to bluff in. Once you do this, you'll really want to get the Demon ASAP—the evil team could flip you if there's another night or two, and if that's the case you could very well hand the good team what they need to win and then not get to enjoy it.",
     "If you are evil near the end of the game, it is time to sow some chaos (if you haven't been already!). While you have the option of revealing as the Goon and claiming to be good, this is not remotely your only option—you can bluff as anything you like to create confusion, or even just to keep up the facade that you are good when you are in fact a secret fourth evil vote. Trying to find the other evil players may be a good idea at this point too, so you can be sure you're coordinating with the right bunch of dastardly ne'er-do-wells."
    ]
   },
   {
    "heading": "Bluffing as the Goon",
    "items": [
     "The Goon can be a tricky bluff. You may want to stay silent about being the Goon for the first half of the game, or bluff as something else initially. Most Goons that come out as the Goon early in the game are killed by the good team, because the good team is afraid that a Goon will turn evil and be a liability. The good news is that staying silent about your character for a few days allows you to watch and listen, and pay attention to the things that will make your Goon bluff more believable, such as who is dying at night, and which \"choose a character at night\" characters are in play.",
     "If you are bluffing as the Goon, the good team will want to know when you turned evil and when you turned good. Each time you turned evil would normally coincide with fewer deaths that night—since an evil player attacked you, nobody died due to their ability. Nights you \"turned evil\" will need to be chosen well, if the good team is to believe you. Also, you will need to know which good players chose you on which nights, if you are to believably claim that you turned good again on that night. You can request that good players choose you at night time so that you turn good, or you can simply claim that you turned good after the player in question mentions that they chose you at night time.",
     "A riskier strategy, but one that sometime works, is to tell the group that you are the evil Goon early in the game. Since a Goon can change alignment many times whilst they live, but they stop changing alignment when they die (because the have no ability), an evil Goon that is executed will stay evil for the rest of the game. This means that it is in the good team's interest to keep an evil Goon alive for a day or three, in the hope that the Goon will turn good again. Unusually, it is of benefit to the good team to execute a good Goon, and to keep an evil Goon alive...at least in the early stages of the game. You can use this to your advantage by claiming to be an evil Goon in the early game, then a good Goon in the late game."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Boffin If the Demon has the Goon ability, they can't turn good due to this ability.",
     "Pit-Hag If the Pit-Hag turns an evil player into the Goon, they can't turn good due to their own ability."
    ]
   }
  ]
 },
 "lunatic": {
  "revision": 3812,
  "flavour": "\"I am the night... I think.\"",
  "ability": "\"You think you are a Demon, but you are not. The Demon knows who you are & who you choose at night.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Lunatic thinks that they are the Demon.",
     "Much like the Drunk, the Lunatic does not know their real character or real alignment. They are woken each night to attack as if they were the Demon that is in play, but their choices have no effect because they have no Demon ability.",
     "The Lunatic wakes during the first night to learn three bluffs and the appropriate number of Minions, but this information may be wrong.",
     "The real Demon knows which players the Lunatic chose to attack each night."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While setting up the game, put the Lunatic and Demon tokens in the bag. Once all tokens have been returned to you, swap the positions of the Lunatic and Demon tokens in the Grimoire.",
     "During the first night, wake the Lunatic and act as if they are the Demon. Show them the THESE ARE YOUR MINIONS info token and point to a number of players equaling the number of Minions in play. (These can be any players, whether or not they are Minions.) Show any three good character tokens as bluffs. (These can even be characters that are in play.)",
     "During the first night, wake the Demon. Show them the YOU ARE info token, then their Demon token. (This tells them they are the real Demon.) Show them the THIS PLAYER IS info token, then the Lunatic token, then point at the Lunatic player.",
     "Each night, before the Demon wakes to attack, wake the Lunatic to act as if they were that Demon. Put a CHOSEN reminder on each player they chose, then put them to sleep. Wake the real Demon, point at the Lunatic, show the Lunatic token to the real Demon, and point at the players that the Lunatic chose. Then the Demon acts as normal.",
     "You can make the Lunatic think they are a different Demon than the in-play Demon by instead putting two Demon tokens in the bag, then replacing one of them with the Lunatic token once they are in the Grimoire."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Lunatic, thinking they are the Shabaloth, wakes each night to choose two players. The chosen players do not die.",
     "The Lunatic, thinking they are the Zombuul, does not wake often at night. The real Zombuul, who is pretending to be the Lunatic's Minion, often attacks the same players the Lunatic chooses, to keep up the illusion that the Lunatic is the Demon."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Drawing a Demon token is always an exciting experience: you will be fighting the good team, killing them off at night, and lying to their faces by day! You are a dangerous scourge on the town, threatening to rip them all to shreds!! .... Well, either that, or you're the Lunatic.",
     "The Lunatic is a unique Outsider, tricking a good player into believing they are playing for evil, only to find that reality does not match up with that belief. Fortunately, these breaks in your evil narrative will be what helps you determine if you are truly evil or not! In nearly all cases, it's best to assume you are legitimate, and only actually begin to doubt if you encounter something that doesn't make sense. For example:",
     "The players you kill don't die, but others do. You're a Shabaloth, but for some reason only 1 out of 2 of your kills are happening every night. You're the Zombuul, but there was an execution and a kill last night. While the real Demon can see and try to mimic your choices to kill, the Demons in Bad Moon Rising are colorful and varied—pay close attention to why kills succeed or fail. Is a wily Innkeeper getting the better of you, or does the real Demon not care for your delusions?",
     "Talk to your 'Minions'. Like a real Demon, you will be told players who are evil along with you. If they are real Minions, they will know you are the Demon. If you are a Lunatic, however... they could be anyone! Townsfolk, other Outsiders, the real Demon's Minions... Keep an eye on your evil team and see how they behave. If they are backing you up and working with you, you probably have nothing to fear. If they are giving you odd looks, fighting against you, or even outright tell you that they're not your Minion, well... that might be an indication everything isn't on the level.",
     "Like a real Demon, you will also receive three characters that are not in play. If you are the Lunatic, these can be anything, and often will include characters that are actually in play—a hint to your true nature. If you know there's no Tea Lady in play, and then across the room a Tea Lady proves themselves (by executing one of their neighbors), it might be time to doubt your evil identity.",
     "This one seems obvious, but should you die and the game continue, that's a huge indication that you were probably not the Demon haunting this town. Of course, keep in mind that if you are the Zombuul, you get one extra life, and the Mastermind forces the game to continue for one more day in the event of your death. So maybe don't jump to conclusions right away depending on how the game is looking.",
     "If you have come to the conclusion that you are the Lunatic, don't despair—all that means is that your true objective has been revealed, and it's time to fight for the good team. You may have spent the first half of the game believing you were a bloodthirsty Demon, but that doesn't mean you can't be a productive member of society now, lending your vote and voice to fighting the true evil lurking in this town.",
     "Don't come out right away once you figure it out—not only will the good team tend towards being suspicious and may just execute you anyway, but there's a lot you can do if the evil team thinks you're under the thrall of your own lunacy still. For example, the Demon knows who you choose to kill each night—if they believe you believe, then you may be able to point towards players you suspect are actually evil. If the Demon has been faithfully following you until that night and suddenly swerves, you may have hit pay-dirt. Evil pay-dirt.",
     "If you think that you are the Lunatic, tell the group this as soon as possible. The sooner that you stop accidentally playing for the evil team, and start playing for the good team, the sooner you can put all your information together. When the good team believes that you are the Lunatic, the correct number of Outsiders can be determined, and any false information that you have given up until this point can be reversed."
    ]
   },
   {
    "heading": "Bluffing as the Lunatic",
    "items": [
     "Bluff as a different character for a while first. Act like a Demon would act for a little while before \"figuring out\" that you are a Lunatic. This can work even if the bluff you have chosen duplicates an in-play good character. After all... a real Lunatic often gets shown bluffs that are in-play characters.",
     "Sincerity is key. Whilst most other characters can coldly give their information, Lunatics tend to have an obvious emotional reaction—an \"aha!\" moment—when they figure out that they are the Lunatic. This emotional reaction can be difficult to fake for some people, but you are much more talented than that. You know how to put a little oomph into your words, and you know how effective it can be in convincing the good team that you are good.",
     "If you come out as the Lunatic, the good team will want to know which players you were shown as your Minions. This is something that you will want to have thought about beforehand—pick the appropriate number of good players, and approach them privately, asking them \"are you my Minion?\". When they say \"no\", which they will, because they are good players, that will give you further credibility when you do come out as the Lunatic later on.",
     "Another way to falsely claim to be the Lunatic, is to reveal your actual Minion(s) to the group when you come out publicly. Tell the group that you approached your (actual) Minions, but they claimed to not be your Minions... which makes you believe that you are the Lunatic.",
     "If you are claiming to be the Lunatic, the group may want to know which players you attempted to attack at night time. You can claim to have attacked the same players that the Demon has attacked, or different ones. It is up to you.",
     "If you are a Minion, and the real Demon has talked to you in private to confirm that you are indeed a Minion, so as to confirm to themselves that they are not the Lunatic, feel free to lie to your own Demon. If the Demon's Minions claim to not be Minions, then the Demon will be completely convinced that they are the Lunatic, and the sincerity with which they tell the group that they are good will be palpable. After all, it is not difficult to bluff as the Lunatic if you genuinely believe that you are! You can always tell the Demon the truth later in the game, after they have convinced the good team that they are the Lunatic, so that they have all the information that they need to win as evil."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Mathematician The Mathematician learns if the Lunatic attacks a different player than the real Demon attacked."
    ]
   }
  ]
 },
 "drunk": {
  "revision": 3855,
  "flavour": "\"I'm only a *hic* social drinker, my dear. Admittedly, I am a heavy *burp* socializer.\"",
  "ability": "\"You do not know you are the Drunk. You think you are a Townsfolk character, but you are not.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Drunk thinks they are a Townsfolk and has no idea that they are actually the Drunk.",
     "During setup, the Drunk's token does not go in the bag. Instead, a Townsfolk character token goes in the bag, and the player who draws that token is secretly the Drunk for the whole game. The Storyteller knows. The player does not.",
     "The Drunk has no ability. Whenever their Townsfolk ability would affect the game in some way, it doesn't. However, the Storyteller pretends that the player is the Townsfolk they think they are. If that character would wake at night, the Drunk wakes to act as if they are that Townsfolk. If that Townsfolk would gain information, the Storyteller may give them false information instead—and the Storyteller is encouraged to do so."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While setting up the game, before putting character tokens in the bag, remove the Drunk token and add a Townsfolk character token. Add the Drunk's IS THE DRUNK reminder token to the Grimoire. Put the swapped Townsfolk character token in the bag, not the Drunk character token.",
     "While preparing the first night, put the Drunk's IS THE DRUNK reminder token by any Townsfolk character token, changing that player's character to the Drunk. They are now an Outsider, and do not have the ability of this Townsfolk character. (But they think they do.)",
     "During the game, act as if the Drunk is actually this Townsfolk character. (If that character would wake to act at night, the Drunk wakes to act. If their ability would give them information, you can give false information to them if you wish. See \"Drunkenness and Poisoning\" in the rulebook.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Drunk, who thinks they are the Soldier, is attacked by the Imp. The Drunk dies.",
     "The Drunk, who thinks they are the Empath, wakes and learns a \"0\" even though they are sitting next to one evil player. The next night, they learn a \"1\".",
     "The Drunk, who thinks they are the Ravenkeeper, is killed at night. They choose the Saint, but learn that this player is the Poisoner.",
     "The Fortune Teller is executed. That night, the Drunk, who thinks they are Undertaker, learns that the Drunk died today."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Drunk will never know that they are the Drunk—they will start the game with a Townsfolk token and behave as that Townsfolk normally while receiving bad information. Figuring out if you are the Drunk can only be discovered via gameplay; be looking for tells like information you receive being demonstrably false, or your ability failing (e.g. a Soldier dying at night).",
     "Figuring out if a Drunk is in play is important—this will allow Townsfolk to know whether or not they should be scrutinizing their information. The most obvious tell that a Drunk may be in the town is if there are more or fewer Outsiders than you expected (if more, there might be a Baron who has let a Drunk into town).",
     "If you suspect a Drunk is in play, it is important to determine which of the Townsfolk it is as soon as possible. There can only be one Drunk in play, so knowing who it is will allow you to treat their information skeptically, but it will also mean that all other Townsfolk can probably trust what they know to be true and reliable.",
     "Differentiating the effects of a Drunk from a Poisoner can be difficult, but crucial. If only one person seems to be receiving false information, they might be the Drunk. If multiple people are receiving sporadically good and bad information, that's probably the work of a dastardly Poisoner. Try to extrapolate from the case where either one is true, and see what inferences you can draw from that. Perhaps a Drunk being in play means that the Butler is lying? Or if there's a Poisoner in a game with only one Minion, you know that nobody who's been executed could have been the Imp.",
     "Characters like the Undertaker and Ravenkeeper will see the Drunk character when checking that player. You do not register as a Townsfolk—you just think you are! This is also true for characters like the Virgin—a Drunk cannot activate them because they are not really a Townsfolk, they're an Outsider.",
     "If you have figured out you are the Drunk, try to reverse engineer what you know. For example, if you thought you were the Empath and have been getting a read of '0', you should be suspicious that you have at least one evil neighbor after all. Or, if you thought you were an Investigator, you can probably assume that neither of the two players you saw were Minions!",
     "Remember that the Drunk receives unreliable information, not false information. In the majority of cases, the information you receive will be wrong, but sometimes the Storyteller may tell you something that is true. This can happen when the alternative would definitely reveal you are the Drunk (e.g. The Drunk Ravenkeeper choosing themselves will be shown the Ravenkeeper).",
     "Keep in mind that characters like the Slayer, Monk and Mayor cannot impact the game with their ability when they are actually the Drunk. For example, a Slayer will not kill a good player instead of the Demon; their shot will always fail."
    ]
   },
   {
    "heading": "Bluffing as the Drunk",
    "items": [
     "You would not know that you are the Drunk at first. You would receive a Townsfolk character. The Storyteller would treat you as if you were that Townsfolk; check the relevant 'bluffing as' section to see how that character would wake (or not!)",
     "The Drunk is the only good character that you can claim to be without another good character calling you out for claiming the same character as them.",
     "Bluff as a character that gains information more passively, such as the Fortune Teller, Investigator, Empath, Washerwoman, Undertaker or Librarian and give deliberately and obviously false information. If your information is ridiculous (like claiming one of two players is the Saint whilst neither is claiming to be the Saint), you look obviously the Drunk.",
     "Bluff as a character that has a power that can fail, then when your fake ability fails, act surprised, and put forward the possibility that you are the Drunk. For example, bluff as the Monk, and claim the player you protected died anyway. Bluff as the Soldier and kill yourself of a night time, or get the Demon to kill you. Bluff as the Slayer or nominate the Virgin, and act surprised when these character abilities have no visible effect.",
     "Insinuate a Drunk is in play, and lead the group on a hunt to find out who it is. This will distract them from the main goal of finding the Demon, and will make them distrust their own good team.",
     "Insinuate that a particular player is the Drunk. This is especially helpful if they have a damning case against your team, such as a Undertaker claiming that your dead Poisoner is indeed the dead Poisoner.",
     "Convincing the group that a Drunk is in play, or that a particular player is the Drunk, is MUCH easier to achieve if the number of people publicly claiming to be Outsiders supports your story. For example, if you are saying that the Virgin is the Drunk, and there is supposed to be just the one Outsider in play, but the real Saint has revealed who they are, then the only way for the Virgin to be the Drunk is if the Saint is lying. If you bluff as an Outsider, or if a fellow evil player bluffs as an Outsider, then it is much easier to convince the good team that a Drunk is in play, because the extra Outsiders make it look like a Baron is in the game, which would add two extra Outsiders.",
     "If you want a fellow evil player to back up your bluff as the Drunk, get them to claim to be the Librarian. The Ravenkeeper and Undertaker work well too, but one of you will have to die for that to work.",
     "If you intend to bluff as the Drunk later in the game, and you believe you can succeed, initially give opposite information to what you want the good team to believe. If you are claiming to be the Empath for example, and later in the game you want to execute your good neighbors, then initially tell the group that both your neighbors are good—if later on, the group comes to believe that you are the Drunk, then they will assume that at least one of your neighbors is evil and execute them both."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Boffin The Demon cannot have the Drunk ability.",
     "Mathematician The Mathematician learns if the Drunk's ability yielded false info or failed to work properly."
    ]
   }
  ]
 },
 "tinker": {
  "revision": 3810,
  "flavour": "\"I think I see the problem. Luckily, I have an idea! This catapult will shoot twice as far with just a minor adjustment...\"",
  "ability": "\"You might die at any time.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Tinker can die at any time, for no reason.",
     "The Storyteller may kill the Tinker at any time.",
     "The Tinker cannot die from their ability while protected from death, as normal."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "At any time, you may decide that the Tinker dies. If this is during the day, immediately declare that the Tinker has died. If this is during the night, mark the Tinker with the DEAD reminder and wait until dawn to declare which players died during the night. (Do not say how.)",
     "While you may kill the Tinker out of the blue during the day, it is most interesting if the Tinker dies at night, because the players will be wondering whether the Tinker died due to their ability or for some other reason.",
     "You can choose to never kill the Tinker. This makes the Tinker look really suspicious.",
     "We recommend that you never kill the Tinker when it would end the game. Players should win or lose by their own efforts, not Storyteller fiat."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "It is the third day. Suddenly, the Tinker dies.",
     "During the night, the Tinker dies, even though the Demon attacked a different player.",
     "The Tea Lady sits next to the Tinker and another good player, protecting the Tinker from death. The Tinker cannot die from their ability.",
     "The Tinker is attacked by the Demon. The Tinker does not die because they are protected by the Innkeeper. Later that night, the Innkeeper dies, so the Storyteller chooses to kill the Tinker too."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Storyteller holds your life in their hands and can snuff it out in an instant! Do not underestimate the petty tyranny that this power trip creates—don't give them a reason to kill you at a terribly inopportune time for the good team!",
     "Reveal you're the Tinker after you die, particularly if you die at night. While you can be targeted by the Demon (or a wily Assassin), the Storyteller can kill you at any time, and may have knocked you off at night to bolster the evil team. For example, if the Demon has been blocked by the Exorcist, you might die instead to create the impression of the Demon still acting. If the Exorcist player knows this, they can decide to block the same player again, as opposed to writing them off as not the Demon. Your death can also create the impression of different Demons—for example, your extra death could point to the existence of a Shabaloth, when the Demon is in fact a Pukka.",
     "Rarely, you will drop dead publicly—an unfortunate accident witnessed by all of the Townsfolk. While this unexpected death might seem like a bummer, consider this upside—as a ghost, the whole town knows that you must be the Tinker, and therefore are good and can be trusted! Nobody else can die publicly during the day outside of an execution. Take advantage of this knowledge to get chatting to those who remain, and aid the town after death.",
     "The Storyteller is always striving to create a balanced game where both good and evil have an equal chance of winning. This means that even though your death will usually seem random, it's probably serving some greater cosmic purpose. This also means that it is information if they choose not to kill you, especially as the town whittles down to three players remaining. If you remain standing close to the end of the game, start to think about why the Storyteller couldn't risk killing you off. Are you among the few good players left alive? (Or are they just screwing with you because they know you expect to die?)",
     "Seriously though, be nice to the Storyteller. Most Storytellers will accept firstborns in exchange for leniency."
    ]
   },
   {
    "heading": "Bluffing as the Tinker",
    "items": [
     "Bluffing as the Tinker is easy... right up until the group starts to question why you are still alive. Aid your bluff by dying, if possible. If you are a Minion, or if you are the Zombuul, or if you are a Demon with a Mastermind in play, feel free to die (preferably at night), to make your bluff seem legitimate.",
     "If you die at night, blame your \"ability\" to confuse the group. If the group believes that you died due to the Tinker ability, then they will remain unsure of which Demon is in play, and which other death-causing characters are in play too, such as the Gambler, Gossip, or Grandmother.",
     "If you stay alive for a long time, simply claim that the Storyteller is deliberately not killing you, so as to make it look like you are not the Tinker. Storytellers are sometimes nasty like this. They think it's \"fun\". They are correct.",
     "The Storyteller will run a balanced game, which means that when just 3 players are left alive, the Tinker would not be randomly killed by the Storyteller just to give evil the win. You can use this information to your advantage, by telling the group to keep you alive as the game comes to an end.",
     "If you are bluffing as the Tinker, and the real Tinker starts giving you funny looks, it is probably best to change your bluff. If the Storyteller kills the real Tinker in the day time, which they might (but shouldn't), then that will confirm that they are indeed the Tinker, and you are lying. Have a backup plan at the ready."
    ]
   }
  ]
 },
 "recluse": {
  "revision": 3853,
  "flavour": "\"Garn git ya darn grub ya mitts ovma lorn yasee. Grr. Natsy pikkins yonder southwise eye begittin afta ya! Git! Me harvy no so widda licks and demmons no be fightin' hadsup ne'er ma kin. Git, assay!\"",
  "ability": "\"You might register as evil & as a Minion or Demon, even if dead.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Recluse appears evil, but is actually good.",
     "Whenever the Recluse's alignment is detected, the Storyteller chooses whether the Recluse registers as good or evil.",
     "Whenever the Recluse is targeted by an ability that affects specific Minions or Demons, the Storyteller chooses whether the Recluse registers as that specific Minion or Demon.",
     "The Recluse may register as either good or evil, or as an Outsider, Minion, or Demon, at different parts of the same night. The Storyteller chooses whatever is most interesting.",
     "A Recluse that registers as a particular Minion or Demon does not have this character's ability. For example, a Recluse that registers as a Poisoner does not wake at night and cannot poison a player."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each time the Recluse is targeted by an ability that detects or affects evil characters, choose which character and alignment the Recluse registers as. (Do whatever is appropriate, such as showing an evil character token, nodding, giving finger signals, or allowing an ability to work that would normally only affect evil, Minion, or Demon players.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Slayer uses their ability on the Recluse. The Storyteller decides that the Recluse registers as the Imp, so the Recluse dies. The Slayer believes that they just killed the Imp.",
     "The Empath, who neighbors the Recluse and the Monk, learns she is neighboring one evil player. The next night, the Empath learns she is neighboring no evil players.",
     "The Investigator learns that either the Recluse or the Saint is the Scarlet Woman.",
     "The Recluse is executed. The Undertaker learns that the Imp was executed.",
     "The Recluse neighbors the Imp and an Evil Traveller. Because showing a \"2\" to the Chef might be too revealing, the Chef learns true information instead—a \"0\"."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Tell everyone that you are the Recluse as soon as possible! This way, much of the good players' misinformation can be accounted for, such as that from the Chef, Empath or Investigator. Characters that get further information, like the Fortune Teller and Ravenkeeper will know not to choose you. However, if the group knows that you are the Recluse, they may want to execute you anyway.",
     "Alternatively, stay silent about which character you are until the final day. If you can figure out which other players are Outsiders, or which characters you have been registering falsely to (hopefully not many), then you may be able to convince the group that you are actually an Outsider. Since the good team will often want to kill a Recluse, and this is not of benefit to the team as a whole, then staying alive by any means necessary is a helpful way to win.",
     "Remember that you are a good player, and are therefore generally a worse choice of execution than any evil player. You also might register as evil even after you're dead—the Undertaker will not get reliable information about you.",
     "You will usually register as evil—be suspicious of anyone saying otherwise. If you are sitting next to an Empath who is saying that both their neighbors are good, or if a Fortune Teller says you are not the Demon, they are probably lying, and therefore evil. Similarly, anyone who claims to have information about you being evil can often be trusted.",
     "Don't get slayed! The Slayer will usually kill you if they select you, and this will make it look like you are the Demon and a Scarlet Woman is in play. This is not helpful to your team, and should be avoided at all costs. Similarly, avoid getting executed, since an Undertaker will usually learn that you are a Minion or Demon, confusing the good team even further.",
     "Registering as evil can sometimes be quite helpful. Players who say that you are evil can often be trusted, and information like the Chef or Empath can be downright useful in helping you detect other evil players... if you can convince the group that you are not actually evil.",
     "If the players are incredibly suspicious of you, and very much want to execute you, it is best to accept your fate before the final day happens. You can even vote for yourself to make sure you are executed. If the group thinks you are evil, then dying before the final day at least confirms that you are not the Demon, and will turn the good team's attention to other players. Dying on the second last day is safe. Dying on the last day means game over for you."
    ]
   },
   {
    "heading": "Bluffing as the Recluse",
    "items": [
     "You would never wake, learn anything, or act during the day.",
     "\"I'm not evil, I just register that way\"—since the Recluse registers as evil, it's a great excuse for you to be registering as evil. This can help you avoid heat from characters like the Empath. Fortune Teller and even the Investigator!",
     "Be as helpful to the good team as possible. Tell them early that you are the Recluse and be proactive about finding other Outsiders, making sure information isn't confused, etc. If they believe you are good, it'll be to their benefit to keep you alive, even if you appear to be messing up their abilities.",
     "Use the Recluse as a backup bluff, or stay quiet about your claim for a while—you can eventually reveal and say you have been hiding to confuse evil players by hiding the existence of your Outsider status, or so that you can check the claims of players gathering information since you would register evil to them.",
     "As the Recluse continues to register as evil even when you are dead, you can maintain this bluff from beyond the grave, even when characters like the Undertaker or Ravenkeeper have had a read on you. Insisting that there is still an alive Minion or Demon out there will help sow confusion into the town.",
     "Knowing that you register as evil will give the good team information to work with; be wary of characters like the Chef, who will want to use you as a focal point for finding other evil players. If you're sitting right next to your Demon, maybe wait and see what people have to say before revealing your bluff.",
     "Claiming to be an Outsider can obscure the presence of a Drunk, and perhaps imply the existence of a Baron."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Ogre If the Recluse registers as evil to the Ogre, the Ogre learns that they are evil.",
     "Sage The Recluse might register as the Demon to the Sage."
    ]
   }
  ]
 },
 "sweetheart": {
  "revision": 3761,
  "flavour": "\"I will never forget her. Never.\"",
  "ability": "\"When you die, 1 player is drunk from now on.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Sweetheart, when they die, makes someone drunk for the rest of the game.",
     "The Storyteller chooses which player becomes drunk.",
     "This ability works while the Sweetheart is dead."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the Sweetheart dies, you choose any one player to become drunk—mark this player with the DRUNK reminder. The Sweetheart does not lose this ability when dead.",
     "You will almost always want to make a Townsfolk drunk, which will hurt the good team, but if evil is winning quite convincingly, you can make an Outsider, Minion, or even the Demon drunk."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Sweetheart dies. The Mathematician is now drunk and may get false information at night.",
     "The Sweetheart dies. The Mutant is now drunk. The Mutant may safely say they are the Mutant, but they do not know this.",
     "The Sweetheart dies. The Demon is now drunk, so their attack at night won't kill anyone."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Don't die! Your death will immediately cause a fellow villager to become drunk, rendering their ability and any information they gain from that point on unreliable. While it is possible for an evil player to become drunk via this method, you are an Outsider and your ability hinders the good team—you should always assume that a fellow good player has been afflicted.",
     "Bluff as an undesirable target for the Demon. To increase your chances of survival, claim to be a character that the Demon wouldn't want to touch—this can be a character like the Sage who the Demon wants to avoid at all costs, or characters like the Artist and Juggler who have used their abilities already. If the Demon thinks you are low priority, they'll focus on other targets, allowing you to avoid death. (Note that it may be to your benefit to reveal your true identity to one or two people secretly so they know whatever 'information' you're offering is not true.)",
     "If you do die, reveal immediately. Knowing that you are the Sweetheart is very important for the good team since your ability only activates on death. It is also worth revealing if you are going to be executed—even if you are out in the open, the Demon will have to decide that night between killing you or a more dangerous target like a prominent Philosopher.",
     "Try and figure out who has become drunk after you die. Even in death, you can be useful—figuring out who has unreliable information as a result of you also means that you can determine who does not have unreliable information.",
     "Beware the Witch and the Cerenovus! The Demon isn't the only way that you can die—a haphazard nomination or careless madness can see you die just as easily as if the Demon kills you. If you know either of these Minions are in play, avoid attracting their ire, or else tread carefully.",
     "Die late in the game if you must. Depending on the state of the game (e.g. who is alive), the drunkenness you inflict on the game may have minimal or no impact. For example if the only character claims alive are a poisoned Snake Charmer, Juggler, Klutz and yourself, then your death is safer than earlier in the game, where you might have messed up the ability of an Oracle or Town Crier."
    ]
   },
   {
    "heading": "Bluffing as the Sweetheart",
    "items": [
     "Most genuine Sweetheart players will not immediately tell the group that they are the Sweetheart. They will most likely bluff as a different character completely, or stay silent about their character for a while. Bluff as a different character initially, or stay silent for a while, to look bona fide.",
     "The Sweetheart is a great backup bluff. If you bluff as the Flowergirl, but somebody else claims to be the Flowergirl, claiming to actually be the Sweetheart may be believed. If you claim to be 3 different characters, and none of them are working, throwing your hands in the air in exasperation and revealing yourself as the Sweetheart might fly.",
     "If you reveal as Sweetheart and don't die for several days... beware. A Sweetheart that reveals to the group will usually be attacked by the Demon fairly quickly. If you stay alive for too long after revealing, the group may wonder why.",
     "Die. Preferably at night. If you are a Minion, or a Demon that can die at night, such as the Fang Gu, then dying is extremely helpful. The good team will believe that a player is now drunk, when this is not the case. Information will be doubted. Good players will look evil. Chaos reigns. Sit back and enjoy the show.",
     "If you die, reveal that you are the Sweetheart publicly, and as soon as possible. This is the time most real Sweethearts will reveal themselves. After you are dead, spearhead a campaign to find out \"which player is drunk\"—if players are spending all their time looking for a drunk that doesn't exist, they are not hunting the Demon as well. Remind the group that one of them is drunk at every opportunity!"
    ]
   }
  ]
 },
 "klutz": {
  "revision": 3758,
  "flavour": "\"Oops.\"",
  "ability": "\"When you learn that you died, publicly choose 1 alive player: if they are evil, your team loses.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Klutz might accidentally lose the game for their team, unless they are clever.",
     "When the Klutz dies, they must declare a player. They may take a few minutes to do so—after all, it's a big decision, and other players may give advice on who to choose, but it is always the Klutz's decision. If they choose an evil player, the game ends immediately and the good team loses. If they choose a good player, nothing happens and the game continues.",
     "It is not the Storyteller's responsibility to prompt the Klutz to declare they are the Klutz and choose a player. The Klutz must do this shortly after they learn that they are dead. Deliberately not doing so is considered cheating."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "When the Klutz player is declared dead, they must declare that they are the Klutz and then point at any player. (Give them time.) If they choose an evil player, the game ends and the evil team wins. If they choose a good player, the game continues.",
     "In the strange situation where the Klutz is evil and chooses an evil player, then the game ends and the good team wins instead.",
     "If the Klutz player doesn't realize that they must choose a player when they die, privately remind them. New players may not understand how their character works."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Klutz dies by execution. After much yelling and confusion, the Klutz chooses a player, who is the Seamstress. Night falls, and the game continues.",
     "The Demon kills Lewis, the Klutz. In the morning, when the Storyteller informs the group that Lewis is dead, Lewis says \"Okay everybody, I was the Klutz,\" and after discussion for a few minutes, Lewis publicly chooses the player that is the Demon. The game ends immediately and evil rejoices."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Like nearly all Outsiders in Sects & Violets, you should avoid dying if at all possible. Your ability is particularly nasty as it can end the game if you choose poorly, but it only becoming an issue if you actually die!",
     "If the good team is floundering, you can die deliberately and confirm someone as good by choosing them. Your ability yields incredibly powerful information for incredibly high risk. Knowing for sure that someone is good allows you to trust them completely, a very rare thing in this edition! Similar to the Snake Charmer, your information can also not be interfered with by the Vortox, meaning that if you suspect that Demon is in play, you don't have to worry about your information being false. (Note: While this all sounds incredibly useful and even tempting, remember that choosing carelessly will lose you the game!)",
     "Before you die, work with the other players and try to find one alive player you believe is good, so you have a safe choice to pick in the event you accidentally die. (It's up to you if you want to reveal your identity before death to this player—if you do, they may be more inclined to trust you while you're both alive. If you don't, your choice will be more of a surprise, but it will look less like you're colluding with that player. It all depends on how the group is leaning right now.)",
     "Don't pick players who are doubling up their character claim with another player—in most cases, a double up means one of the two is evil, which gives you a 50/50 chance to lose! This includes the Evil Twin and their good twin, since it is very difficult to tell for sure which one is actually evil. Aim for players with unique character claims instead.",
     "If the group is keen to execute you, you can preempt the voting by loudly proclaiming which player you WILL choose as the Klutz after you die. If the group thinks that this player might be evil, they are less likely to kill you, which helps the good team. After this, if the Demon doesn't kill you that night, it probably means that the Demon did not want to kill you because it knows that you would choose a good player anyway.",
     "If you die and choose a player, and the game does not end, you can be almost certain that that player is good. Since the Klutz is not affected by the Vortox, the No Dashii, and probably not by the Sweetheart or Philosopher, then you can safely assume that you are not drunk or poisoned."
    ]
   },
   {
    "heading": "Bluffing as the Klutz",
    "items": [
     "Die! Getting yourself killed and then claiming to be the Klutz can be a game-changer. Some evil characters even naturally result in dead evil players as the game proceeds, which makes the Klutz an even more viable bluff than usual. If you are a Fang Gu that just passed on their ability, or a Minion who was just killed by their Vigormortis, go all in and give the good team a real fright.",
     "When you \"choose a player\" as the Klutz, you have a few options:",
     "Choose a player that you know to be good, and that the group thinks is good—this will endear you to the player in question, and make you look more trustworthy to the group, which in turn means people will listen to you, your lies, and your misinformation.",
     "If your Klutz claim is solid and believed, choose a player you know to be evil—since the group believes you, they will believe that this player is good, and they will be protected from scrutiny for at least a while!",
     "If your Klutz claim is dubious, choose a player that you know is good but the group is uncertain about. This will lump this player in with you for the rest of the game, and if you come out under fire as actually evil, so will they.",
     "Finally, if your Klutz claim is dubious and your group is savvy to the idea that you would try and drag a good player down with you, double bluff them by picking an evil player, making them look good at your expense. The more you insist they're evil, the more the group will insist they're good!",
     "The Klutz is a good back-up bluff. Either stay quiet about your role or bluff as a different character, and then admit you are the Klutz later. Since this is what a real Klutz would do, you will be more believable than if you simply came out as the Klutz without any fanfare.",
     "A fun option for players fond of the long game is to tell one or two players in private that you are the Klutz while bluffing as something else publicly. This is a great way to build up trust with good players, as you can argue this secret reveal is because you trust them not to kill you. Players like to be trusted, and until they have information that cast suspicion on your claim, will likely be inclined to return the favor. You can then have all sorts of fun—for example, get these players spreading misinformation on your behalf, confusing the available information while you barely lift a finger!",
     "Revealing you're the Klutz while still alive isn't optimal, but there's a couple of scenarios where it can become very necessary. For example, you might simply be trying to avoid execution! Another clever reason is when you are faced with a scenario where the number of publicly revealed Outsiders equals the number of Outsiders that are meant to be in the game—this gives the good team a lot of information about what sort of evil is in play, and makes those Outsiders trustworthy good players. By revealing yourself, you muddy the narrative, making all Outsiders in the game look dubious and introduce the idea that the Demon is the Fang Gu. Finally, it's probably for the best to \"reveal\" near the end of the game, preferably on final day if the good team don't pressure you too much—it doesn't make much sense to hide when you no longer \"fear\" being killed by the Demon!"
    ]
   }
  ]
 },
 "moonchild": {
  "revision": 3808,
  "flavour": "\"Scorpio looks sideways at the lovers, and you have a choice to make. With silver cross my palm, and your fate shall be revealed. With steel cross my throat, and by the stars you shall regret it.\"",
  "ability": "\"When you learn that you died, publicly choose 1 alive player. Tonight, if it was a good player, they die.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Moonchild curses someone upon death, killing them too.",
     "The Moonchild must choose a player within a minute or two of learning that they are dead, whether by an execution or at dawn when the Storyteller declares who died at night. The Moonchild can take their time and get advice from the group before making this decision.",
     "If the Moonchild chooses a good player, that player dies tonight. If they choose an evil player, nothing happens.",
     "As always, play along if an evil player is bluffing as the Moonchild and pretends to use their ability.",
     "It is not the Storyteller's responsibility to prompt the Moonchild to choose a player. The Moonchild must do this shortly after they learn that they are dead. Deliberately not doing so is considered cheating.",
     "If the Moonchild is sober and healthy at night but was drunk or poisoned when they chose a player today, that player dies. If the Moonchild is drunk or poisoned at night but was sober and healthy when they chose a player today, that player doesn't die.",
     "The Moonchild kills the Goon if the Goon was good when the Moonchild chose them, regardless of the Goon's alignment at night."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "When you declare that the Moonchild's player has died, the Moonchild chooses any alive player. If the chosen player is good, mark their character token with the DEAD reminder. Tonight, the player marked with the Moonchild's DEAD reminder dies.",
     "If the Moonchild doesn't realize that they must choose a player when they die, privately remind them. New players may not understand how their character works."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Pukka kills the Moonchild. The next morning, the Moonchild chooses a player, who is the Exorcist. That night, the Exorcist dies.",
     "The Pacifist is in play. The Moonchild is executed but remains alive. The Moonchild does not choose a player, because the Moonchild did not die.",
     "The Shabaloth eats the Moonchild. The Moonchild chooses the Assassin, who remains alive. The Shabaloth regurgitates the Moonchild. A few nights later, the Shabaloth eats the Moonchild again. This time, the Moonchild chooses the Gossip, who dies."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Try to avoid dying if you can! Even though you're an Outsider, you are still a good player, and in Bad Moon Rising you don't always have a lot of good players to spare. This is especially true for you, since the extra player who dies thanks to your ability must be good, meaning you can't even hope to take someone evil out with you. Bluffing as something difficult to kill (like the Fool or Goon) to avoid the Demon's attention is a good option, especially if you quietly reveal to good players your real ability so they don't turn around and execute you. Alternatively, you can just not admit anything to anyone until you absolutely must, keeping yourself safe that way!",
     "DO die. This isn't always the best move (and should really only be attempted early in the game), but your ability is a pretty strong confirmation that a player is good. If they die, you can be confident they are telling the truth, which in turn means that you can trust their information. It's best to coordinate who you're going to choose before your death—some good players will be more comfortable with an early death compared to others. Asking for the town to execute you for the sake of gaining information is also a good way to build trust if you are dealing with suspicion—most evil players will not volunteer to die. A Zombuul or Devil's Advocate may throw a spanner in your works though!",
     "On death, choose someone you think is good to inflict with your deadly curse. There's a couple of great reasons for this! Firstly, should they die: you know you can trust that they are good, and that any information they have is probably reliable. Secondly, if your ability activates and this person dies, it is likely that you are telling the truth. While the evil team can simulate your ability activating via the help of the Demon or Assassin, they will often just accept the free extra kill that you provided, leading to an unusual number of deaths. If the good team believes you, they can believe the person you killed, and from there start to piece information together to ferret out the evil team lurking among them!",
     "On death, choose someone you suspect is evil. There's a couple of great reasons for this! Firstly, if you believe that the following night is going to see a lot of death (e.g., a Po has charged up), then the extra kill from your ability might be the one that pushes the game firmly in evil's favor. Secondly, should that player not die? You can now be reasonably confident that they are evil. The confirmation is not as drastic as confirming someone as good, but if you believe you are sober, then regard that player with a lot of suspicion moving forward—there's usually more than one clue that someone isn't who they claim to be.",
     "When choosing the player you intend to pick, be aware that characters that \"cannot die\" or are protected at night will not die as a result of your ability. This includes characters like the Sailor and Fool, and players in the company of a Tea Lady or an Innkeeper. Try to have a good idea of who is who before you die, so you can choose around these character. Or, if you want to avoid an extra death, you can deliberately choose one of them, keeping the death toll from rising too dramatically.",
     "If the Godfather is in play, they will get the chance to kill the same night that you die and curse someone. If you suspect a Godfather, be aware of this extra kill and plan your choice accordingly. Also be aware that they could choose to trick you into believing you killed a good player, but in fact it was an evil Minion thrown under the bus to sow chaos and confusion in the afterlife!"
    ]
   },
   {
    "heading": "Bluffing as the Moonchild",
    "items": [
     "Bluff as the Moonchild so that the good players are afraid to execute you. Depending on how many players are left alive, many good players will be reluctant to execute a Moonchild. The threat that another player will die if you die can be enough to dissuade them from voting for you.",
     "Even better than just saying that you might be killing another player too if you die, is telegraphing specifically who you will pick if you die. For example, if the players are discussing whether or not to execute you, you can claim that if you die, you intend to pick the player claiming to be the Innkeeper. After all—you will have to pick someone. This may be enough to get the Innkeeper to avoid voting for you, as well as any other player who wants to keep the Innkeeper alive.",
     "The Moonchild is an interesting bluff to reveal once you are dead. If you have stayed silent about your character up until this point, or if you feel like changing your bluff upon death, the Moonchild is a great choice. You die. You claim to be the Moonchild. You pretend to curse a player. Whether or not that player dies, good will tend to focus on your Moonchild ability to the exclusion of other, more important, information.",
     "When it comes time to curse a player—pick a good player, and coordinate with the other evil players so that this player lives through the night. For example, if you choose the Tea Lady, and then they live through the night, they will look evil the following day, and probably be the executed player.",
     "When it comes time to curse a player—pick an evil player, and coordinate with the other evil players so that this player dies tonight. Either the Demon, an Assassin or Godfather can kill this player, which will make this evil player look good. You will lose an evil player because of this strategy, but sometimes feeding misinformation to the good team is more important than keeping evil players alive."
    ]
   }
  ]
 },
 "saint": {
  "revision": 3851,
  "flavour": "\"Wisdom begets peace. Patience begets wisdom. Fear not, for the time shall come when fear too shall pass. Let us pray, and may the unity of our vision make saints of us all.\"",
  "ability": "\"If you die by execution, your team loses.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Saint ends the game if they are executed.",
     "If the Saint dies by execution, the game ends. Good loses and evil wins.",
     "If the Saint dies in any way other than execution—such as the Demon killing them—then the game continues."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the Saint dies by execution, declare that the game ends and evil wins.",
     "The Saint's ability has the strange phrase \"your team loses.\" In TROUBLE BREWING, this will always mean \"evil wins\" because the Saint is always good. In other editions, it is possible for characters to change alignment. If the evil Saint is executed, good wins."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "There are seven players alive and nominations are in progress. The Saint gets four votes and is about to die. Then, the Baron is nominated but only gets three votes. No more nominations occur today. The Saint is executed, and evil wins.",
     "The Imp is nominated, and the players vote. The Gunslinger kills the Saint. The Saint dies, but the game continues.",
     "The Saint is executed. However, the Scapegoat's ability is triggered, so the Scapegoat dies instead. The game continues, because the Saint did not die."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Do not get executed.",
     "No, really. Don't. If you die by execution, the game ends, and your whole team loses. Make sure the good team knows you are the Saint! Tell it in the streets! Tell it from the rooftops! Tell it to everybody! You must be believed to be a good player, or it's curtains. If you have been nominated, cry black and blue that you are the Saint, loudly and publicly... the fate of the game depends on it.",
     "To help prove that you are good, you can arrange for other good players to confirm your identity. Kill players sitting between you and an Empath so that the Empath learns your alignment. Convince the Fortune Teller to select you at night to prove you are not the Demon. Find a Ravenkeeper and get them to agree to choose you so they learn who you are. Get a Slayer to attempt to slay you. The Demon will usually not want to kill you at night, so the question of who you really are will be asked by the group at some stage, and having some players back you up could be crucial.",
     "Alternatively, either stay silent, or bluff as a juicy target for the Demon to attack, such as the Slayer or the Monk. If you die at night, then you remove the possibility of being executed accidentally by the good team. It's only executions that count for your ability.",
     "Find out which other Outsiders are in play. If there are supposed to be two Outsiders in the game, and the only Outsiders to come out publicly are you and the Recluse, for example, then even though you both look inherently suspicious, there are supposed to be two Outsiders in play, so the good team may believe that you are good for this reason alone. If you're the only one, so much the better! It must be you and a Drunk."
    ]
   },
   {
    "heading": "Bluffing as the Saint",
    "items": [
     "You would never wake, learn anything, or act during the day, except on your execution, at which point the game is already over.",
     "Because of the Saint's loss condition, it is easily one of the best evil bluffs in the game. It is such a risk to execute you that the good team will usually err on the side of caution and leave you alone. This does not mean that it is bulletproof; on the final day, you're at the same risk as everyone else (since if they don't execute the Demon, they lose anyway). You'll also come under a reasonable amount of scrutiny as the game progresses.",
     "Saint is often an excellent bluff for the Poisoner in particular. Even if the good team truly believe you to be evil, perhaps with information from all three of the Investigator, Empath, and Ravenkeeper, the good team may still be too scared to execute you before the final day, by when you've already done all the damage you need to. You can then either get executed and win for the evil team, or if you think the good team know you're not the Demon, have the Imp attack themself in the night and make you the new Demon.",
     "If you are the Imp, you know that your execution causes your team to lose if there's no Scarlet Woman in the game. Because of that, if you're slated to be executed and try desperately to save yourself, the good team may correctly interpret that as a Demon trying to save themselves, at least long enough to kill themself and pass on the responsibilities to a Minion. That is severely limited by the Saint bluff, however—they may read that you want to avoid execution to stop your team from losing, but not know which team that is.",
     "Bluffing as the Saint in a game with no Baron can be tricky since you will likely be conflicting with other Outsiders. Fortunately, your loss condition makes you a larger threat to execute over a Butler or Recluse; use this to your advantage to leverage the execution of a good player.",
     "You may be detected as evil at some point during the game. A great counter-argument is that because you are the Saint, you are being targeted by the Storyteller. For example, you could say you are the Fortune Teller's false positive, or that an Empath getting an evil read on you is actually Drunk.",
     "Good players benefit from bluffing as the Saint as well! Demons are unlikely to target a Saint since they would much rather they be executed. Using this to your advantage can allow you to survive a few days longer as an Empath or Fortune Teller.",
     "If you are executed, it will become immediately obvious you are not the Saint when the game doesn't end. Be prepared to have a back up bluff, such as the Recluse, or a powerful Townsfolk who didn't want to die (like the Undertaker or Slayer).",
     "Beware of Slayer(s)! The Saint is usually a very powerful bluff to keep yourself safe from execution, but if a Slayer is in play, they will very likely want to test you, and would not trigger the Saint's lose condition using their ability. One good way to circumvent this is to have a Minion bluff as the Saint, get slayed, and then have the Imp pass the Demonhood to them after that.",
     "If you get nominated, drop any previous bluff and come out as the Saint. Claim that your previous information and character were a ploy to attempt to get the Demon to target you. This will usually give the good team significant pause.",
     "Don't be afraid to claim to be the Saint, even if there's already one in play. The good team can usually resolve cases of two players claiming to be the same character by executing them both in either order, but this is not possible to do with the Saint.",
     "Claiming to be an Outsider can obfuscate the presence of the Drunk, or cause the good team to think that a Baron is in play."
    ]
   }
  ]
 },
 "barber": {
  "revision": 3764,
  "flavour": "\"Did you know that barbery and surgery were once the same profession? No? Well, now you do.\"",
  "ability": "\"If you died today or tonight, the Demon may choose 2 players (not another Demon) to swap characters.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Barber allows the Demon to swap two characters.",
     "The players' alignments stay the same when they swap characters. Each player learns which character they become.",
     "The Demon may choose not to swap players.",
     "If a player becomes a new character, they gain the new ability, even if it was a \"you start knowing\" ability or a \"once per game\" ability that the original character already used.",
     "If there is more than one living Demon, the Storyteller chooses which Demon makes the swap.",
     "The Demon may choose themself to swap.",
     "The Demon may not choose another Demon player to swap.",
     "If a player dies then becomes the Barber, the Demon may not swap two players' characters tonight."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the Barber dies, mark them with the HAIRCUTS TONIGHT reminder.",
     "During that night, wake the Demon. Show them the THIS CHARACTER SELECTED YOU info token, then the Barber token. The Demon either shakes their head no or points to two players. Put the Demon to sleep. Remove the HAIRCUTS TONIGHT reminder.",
     "If the Demon pointed to two players, swap the character tokens of the chosen players. One at a time, wake each swapped player, show them the YOU ARE info token and their new character token, then put them to sleep. If a player's alignment does not match the color of their character token, turn it upside-down.",
     "If a good player becomes a Minion or Demon, or an evil player becomes a Townsfolk or Outsider, you may wish to remind them that their alignment has not changed."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Barber dies. The Demon considers swapping the Clockmaker and the Juggler, but then does nothing.",
     "The Barber dies. The Demon swaps the alive Oracle with the dead Barber. Now, there is an alive Barber and a dead Oracle.",
     "The Barber dies. The Vortox swaps themself with an alive Witch.",
     "The Barber dies. The Vigormortis swaps themself with a dead Sweetheart. The old Vigormortis is now the evil Sweetheart. Because the Pit-Hag created a good Demon during the previous night, the game continues."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Don't die! Your death will immediately give the evil team a massive advantage—they have a wealth of options available to them with your swapping ability, and will definitely utilize them to undermine the good team as much as possible.",
     "Bluff as an undesirable target for the Demon. To increase your chances of survival, claim to be a character that the Demon wouldn't want to touch—this can be a character like the Sage, who the Demon wants to avoid at all costs, or characters like the Artist and Juggler who have used their abilities already. If the Demon thinks you are low priority, they'll focus on other targets, allowing you to avoid death. (Note that it may be to your benefit to reveal your true identity to one or two people secretly so they know whatever 'information' you're offering is not true).",
     "If you die, you should come out, but maybe not immediately. It's important for people to know that a Barber swap has taken place, but if you wait a few minutes, most good players will come out and let you know that they've had their characters changed. If you reveal after someone has come out as changed, you will look a lot more credible.",
     "Deliberately dying might be viable in certain games - for example, if you have a good idea who all evil players are, OR if you're certain that most evil players are dead. These conditions block the most difficult Barber swap to detect (two evil players swapping characters), meaning the demon is more likely to try and swap good players (confirming you), or no players (thus minimize your effect on the game).",
     "If you are a good player and your character changes on the night that the Barber died, it is usually best to tell the town as soon as possible, since you confirm the existence of the Barber, and can help you find the person you were swapped with. Unless you were swapped with an evil player, the other player will probably also want to come out, and then you know you can trust that person!",
     "Help, I'm the Demon and the Barber just died! The Barber's ability is very versatile and powerful, but it can be tricky to use, especially when you kill them unexpectedly! Here's a few options for the caught-off guard Demon:",
     "Swap two evil players. In nearly all cases, you're doing this to move the demon to another evil player, thus invalidating information from all sorts of good characters (including the Flowergirl, Savant, and even the Dreamer). A well timed move of the Demon can completely throw the good team off your trail.",
     "Swap two good players! Keeping in mind that you can swap alive and dead players this way, you can use this to disable a troublesome Philosopher or Sage, among many other difficult characters... simply by swapping them with the newly dead Barber. You can also swap a known Mutant to put a player in a difficult position where they cannot easily admit the swap has taken place. Finally, you can just swap two random players to create confusion! Be aware: Good players will obviously know that they've been swapped, and swapped players will know each others' characters and be able to trust each other. Make sure that neutralizing that troublesome Townsfolk is worth the new information!",
     "Swap an evil and a good player. This is usually not a good idea, since a good player with an evil ability can cause team evil a lot of damage. A good Witch, or a good Cerenovus, for example, are dangerous. However, they may be so dangerous to both sides that the good team decides to execute a good player that becomes an evil character and talks about it. However, it works both ways. If the evil team can gain a good player's ability that can be used against them, it can be devastating. For example, an evil player becoming a Sweetheart, Philosopher or Snake Charmer can be awesome.",
     "Sometimes, it is best to do nothing at all when a Barber dies. If you have no good characters that you feel like swapping, and you are happy with which evil players are which evil characters, simply do nothing. Since this choice has no game effect, this keeps your position strong, and either makes the Barber look like they are lying, or makes it look like the Demon and Minion swapped characters. Either way, this is false information to distract and confuse the good team."
    ]
   },
   {
    "heading": "Bluffing as the Barber",
    "items": [
     "Real Barbers often don't reveal they are the Barber. Stay silent about your character, or bluff as a different character, whilst you are still alive.",
     "Alternatively, just come out early and say you are the Barber. Players will still probably want to keep you alive. It's not a big deal either way.",
     "If you die, obviously no good players' characters will be swapped, so no good players will be telling the group that their characters swapped. If you die, you will need to convince the group that either the Demon did not swap any characters, or the Demon swapped two evil players.",
     "Coordinated double punch! If you die in a game with 2 other evil players, have them claim that their characters are swapped. This makes you look super trustworthy as the Barber, and they look even better. For example, you are the Witch, claiming to be the Barber, and you die. The following day, the Vigormortis and the Pit-Hag, who were claiming to be the Dreamer and the Sage, tell the group that their characters swapped, that they are now the Sage and the Dreamer. Game. Set. Match."
    ]
   }
  ]
 },
 "mutant": {
  "revision": 3765,
  "flavour": "\"I am not a freak! I am a human being! Have mercy!\"",
  "ability": "\"If you are \"mad\" about being an Outsider, you might be executed.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Mutant is executed if they try to reveal who they are.",
     "\"Madness\" is a term that means \"you are trying to convince the group of something.\" So, if the Mutant player is mad about being the Mutant, this means they are trying to convince people that they are the Mutant. If they are mad about being an Outsider, this means they are trying to convince people that they are an Outsider.",
     "This can be by verbally hinting who they are, or by their silence when questioned. It is always up to the Storyteller to decide what the Mutant is doing. If you think they are trying to convince the group they are an Outsider in any way, you can execute them—even outside the nomination phase, or at night. If you do, no other executions may happen today by normal means, since there is only one execution per day.",
     "If the Mutant hints that they are the Mutant at night, you may execute them that night, even if an execution happened today. Declare they have died, and continue the night phase as normal. An execution may still happen the next day."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "At any time (even at night), if you believe that the Mutant is mad about being an Outsider, then you can decide to execute the Mutant. Declare this to the group. They die—mark them with a shroud.",
     "If you execute them during the day before the normal execution happens, go to the night phase. (There is a maximum of one execution per day.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "Ten seconds into the first day, the Mutant says to the group that they're the Mutant. The Storyteller declares that the Mutant is executed immediately. There is no nomination for an execution today, since there is a maximum of one execution per day.",
     "A Witch privately talks to the Storyteller and says that Evin, who is playing the Mutant, told them he is the Klutz. The Storyteller chooses to execute the Mutant immediately.",
     "The Mutant tells the group that they are a Townsfolk, but does not say which one. When questioned if they are the Mutant, they stay silent. After a minute or so of silence, the Storyteller executes the Mutant.",
     "The Mutant says they are the Oracle, gives some bogus Oracle information, then says \"By the way, I am definitely not the Mutant\" while giving a subtle wink. The Storyteller chooses to execute the Mutant immediately."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Never admit to being the Mutant. Never even admit to being an Outsider. \"Admitting\", of course, is a tricky thing to define. In Blood On The Clocktower, the term \"mad\" is used instead. What this means, is that if you try to convince anybody that you are the Mutant, the Storyteller can (and should) execute you immediately. Or, if you try to convince the group that you are an Outsider, the Storyteller can (and should) execute you immediately. This is the judgement call of the Storyteller, and the Storyteller will make their decision based on what they think you are trying to do, not just the words you use. For example, if you tell the group that you \"might be the Mutant, but might not be\", then the Storyteller may judge that you are trying to convince the group that you are the Mutant, and execute you. Or, if the whole group is asking what your character is, and you stay silent, refusing to say who you are, then the Storyteller may judge that your silence is a way that you are trying to convince the group that you are the Mutant, and execute you.",
     "Be proactive. Don't stay silent. As discussed above, Mutant players that stay silent the whole game tend to get executed by the Storyteller. If you talk, pick a Townsfolk to claim to be, and do your best to convince the group that you are a character other than the Mutant, then you almost certainly won't get executed. For example, if you spend the game convincing people that you are the Oracle, and give the best, most sensible sounding information that you can, you won't be executed. And, if the Demon kills you because they think you are a threat, then that's fine too! After all, if you die at night, it means that another good player (which, statistically speaking, would have been a Townsfolk character) doesn't die instead.",
     "Deliberately coming out as the Mutant has some benefits and some drawbacks. On the one hand, if your execution goes off, you will be confirmed as a good player, and everyone will believe you. On the other hand, that's an execution that the good team don't get to dictate themselves, and if you go off too early in the day, you can block characters like the Savant, Artist and Juggler from using their abilities. Finally, the Storyteller may simply choose not to execute you, which will leave you in an ambiguous state of unconfirmed despite not satisfying the madness of your ability... which will make you look especially evil.",
     "Come out secretly to one or two players you trust. You're going to be bluffing as a Townsfolk, which can look suspicious and cause problems for you down the line (especially if your information isn't adding up with what the other players are getting). Admitting the truth early on means that the people you trust will know to discount your information and protect you from accusations. (Additionally, knowing about your presence can be particularly important for determining if there is a Fang Gu around!)",
     "Beware the Storyteller! They will be on the watch for you fulfilling your madness, and it won't take too much for them to execute you, thus denying the good team a chance at killing the Demon! Avoid mentioning your true identity within earshot of the Storyteller, but also be wary about revealing to suspected evil players—they can tell the Storyteller what you've said, and get you killed that way!"
    ]
   },
   {
    "heading": "Bluffing as the Mutant",
    "items": [
     "The Mutant is an excellent fallback bluff if your more difficult/risky claim is falling apart under you. As a Mutant, it would make sense that your Oracle information doesn't add up, since you're lying to cover for yourself!",
     "If you reveal your \"identity\", the Storyteller can't execute you, since you aren't actually the Mutant. Blame this on the Mutant's \"might\" condition—the Storyteller only executes you at their discretion, and might spare a Mutant to make them look more suspicious/avoid confirming information for the town. Claim this is what is happening when you are not executed.",
     "\"Reveal\" secretly to a couple of players to gain their trust. This is a good move as a regular Mutant, and if they believe you, they'll cover for you when other players become suspicious of your haphazard or confusing information claims. Because your death is an execution that takes control away from the good team, players will be compelled to protect you and your identity. This will also serve to keep them preoccupied in the meantime, which is a nice bonus for you!",
     "The Mutant doesn't have a lot of information, and is a hard bluff to pull off logically. Try to play the 'emotional' side of the character instead. Appealing to people to help safeguard your true identity, acting nervous around the Storyteller and players suspected of evil, and trying your best to be helpful are all hallmarks of a real Mutant player!",
     "One huge advantage of bluffing Mutant is the ability to confuse the Outsider count. Urgently whispering to good players that \"that Sweetheart is lying, because I'm the real Outsider!\" introduces the danger of a Fang Gu being the Demon in play. At the very least, it casts doubt on existing Outsiders when they come out, since you've added yourself to their number. The secretive nature of the Mutant makes this an especially potent tactic since you can (and should) convince other players to argue about your existence for you, meaning the poor real Outsiders will have a harder time confronting you directly and tracing your terrible lies back to your evil team!"
    ]
   }
  ]
 },
 "godfather": {
  "revision": 3801,
  "flavour": "\"Normally, it's just business. But when you insult my daughter, you insult me. And when you insult me, you insult my family. You really should be more careful—it would be a shame if you had an unfortunate accident.\"",
  "ability": "\"You start knowing which Outsiders are in play. If 1 died today, choose a player tonight: they die. [-1 or +1 Outsider]\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Godfather takes revenge when the town kills Outsiders.",
     "Whenever an Outsider is executed and dies, the Godfather chooses one player to die that night.",
     "The Godfather only kills if an Outsider dies during the day. Outsiders that die at night don't count.",
     "If the Godfather is in play, this adds or removes one Outsider from play.",
     "At the start of the game, the Godfather learns which Outsiders are in play.",
     "If two Outsiders died today, the Godfather still only kills one player tonight."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While setting up the game, before putting the character tokens in the bag, either remove one Townsfolk and add one Outsider or remove one Outsider and add one Townsfolk.",
     "During the first night, wake the Godfather. Show them the character tokens of all Outsiders in play. Put the Godfather to sleep.",
     "If an Outsider dies during the day, mark them with the DIED TODAY reminder. That night, wake the Godfather. They point at any player. Put the Godfather to sleep. The chosen player dies—mark them with the DEAD reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Godfather learns that the Lunatic and the Moonchild are in play, so the Godfather bluffs as the Tinker. During the third day, the Lunatic dies by execution. That night, the Demon kills the Minstrel, and the Godfather kills the Pacifist.",
     "The Tinker is executed but remains alive, because they were protected by the Devil's Advocate. The Godfather does not act that night. The next day, the Tinker dies due to their own ability. That night, the Demon kills a player, and the Godfather kills themself to appear like a good player."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Godfather either adds or removes an Outsider from the normal game setup at the Storyteller's discretion. You can then kill these innocent good players for an extra kill at night... but only if you can convince the town to do your dirty work for you! Your ability is subtle, but powerful when abused in the right ways.",
     "You start knowing which Outsiders are in play, which can help you and your evil team have an idea of what to expect. If you know there's a Lunatic for example, you can expect them not to come out for a while, and can bluff as an extra Outsider yourself. Alternatively if there is a Goon, you may want to seek them out and make an allegiance, turning them evil to join you instead of just getting them killed. This is reliable, powerful information—use it however best helps your team.",
     "If there's one less Outsider than expected, you can fill this gap with a bluff—while players will suspect you in the event of there being more or less Outsiders than expected, they tend to overlook entirely if there are exactly as many Outsiders as there's supposed to be. (This can also make it an exceptional bluff for your Demon!)",
     "If there's one more Outsider in play than expected, it's probably best to try and convince the town that there isn't a Godfather in play, and that one of the Outsiders is bluffing and secretly evil. This not only keeps up the ambiguity of the Minion in play (meaning the terrifying Mastermind continues to be a possibility), but if they believe you, they might even start executing, giving you a free extra kill!",
     "Get them Outsiders executed by any means necessary! Not only are you killing a good player and activating characters like the Moonchild, but you will get an extra kill that night. If you manage to time this well, your evil team can unleash a devastating counter-attack on the good team with your unexpected aid!",
     "Coordinate with the Demon when you have the chance to kill to maximize the amount of players that die. It can be a bummer to get a kill and then totally miss because the Demon was going to kill them anyway. Plus, the more players who are dead in a single night, the more likely the good team are to just totally panic.",
     "When you have a chance to kill, you can deliberately choose a dead player to mask your extra kill, hiding the fact that you are in play. This can be very useful if you are trying to push the narrative that no Godfather is in play—the good team typically stop killing Outsiders once they realize you're around, and this method keeps the shade firmly on them. Delaying gratification for a more deadly late game kill can be very satisfying!"
    ]
   },
   {
    "heading": "Fighting the Godfather",
    "items": [
     "Count how many Outsiders are in play. If the number is 1 fewer or 1 greater than the number that there should be, then you probably have a Godfather in play. Some Outsider players, particularly the Goon and the Lunatic may not want to reveal who they are straight away, so this may be tricky at first. But, if you can get all Outsiders to reveal who they are, and the tally is different than expected, then you know that you have a Godfather in play or an Outsider is lying.",
     "If you know that a Godfather is in play, then you know that other Minions are not in-play (if there is only 1 Minion in-play). In this case, you know that the players claiming to be Outsiders are good and should not be executed, and also that you don't need to worry about the Mastermind or Devil's Advocate.",
     "If you suspect a Godfather, be cautious of killing Outsiders. Executing an Outsider loses you a good player, then you will lose another 2 (or more!) good players that night, which can be devastating.",
     "In Bad Moon Rising, knowing which Minions are in play is crucial to winning. If you don't know whether a Godfather is in play or not, and an Outsider is executed, pay particular attention to how many players die that night. If an extra player dies that night, or if the number is normal, you have information about which Minions are in play. There may be other reasons that extra players die at night, such as the Gambler, Gossip or Tinker, so rule these causes out first."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Heretic Only 1 jinxed character can be in play."
    ]
   }
  ]
 },
 "poisoner": {
  "revision": 3850,
  "flavour": "\"Add compound alpha to compound beta... NOT TOO MUCH!\"",
  "ability": "\"Each night, choose a player: they are poisoned tonight and tomorrow day.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Poisoner secretly disrupts characters' abilities.",
     "Each night, the Poisoner chooses someone to poison for that night and the entire next day.",
     "A poisoned player has no ability, but the Storyteller pretends they do. They do not affect the game in any real way. However, to keep up the illusion that the poisoned player is not poisoned, the Storyteller wakes them at the appropriate time and goes through the motions as if they were not poisoned. If their ability gives them information, the Storyteller may give them false information.",
     "If a poisoned player uses a \"once per game\" ability while poisoned, they cannot use their ability again."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Poisoner. They point at any player. The chosen player becomes poisoned—put the POISONED reminder token by the chosen player's character token. Put the Poisoner to sleep. (This poisoned player wakes and acts normally. They have no ability, but they think they do. If their ability would give them information, you can give false information to them if you wish. See “Drunkenness and Poisoning” in the rulebook.)",
     "Each dusk, the poisoned player becomes healthy—remove their POISONED reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "During the night, the Poisoner poisons the Slayer. The next day, the Slayer tries to slay the Imp. Nothing happens. The Slayer now has no ability.",
     "The poisoned Empath, who neighbors two evil players, learns a \"0\". The next night, the Empath, no longer poisoned, learns the correct information: a \"2\".",
     "The Investigator is poisoned. They learn that one of two players is the Baron, even though neither is a Minion. (Or they could learn the right players, but the wrong Minion type.)",
     "The Undertaker is poisoned. Even though the Imp died today, they learn that the Virgin died. A few days later, a poisoned Saint is executed and dies, and the game continues.",
     "The Poisoner poisons the Mayor, then becomes the Imp. The Mayor is no longer poisoned because there is no Poisoner in play."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Identifying targets for poison is vital. Characters who get information over several nights like the Fortune Teller or Undertaker are great choices if you can find them. You can also make your choice based on the player; players who are strong leaders and rallying the good team or players who are quiet and trying not to attract attention are good options.",
     "Undermine players who trust each other by poisoning the characters getting key info in that clique. If a group is rallying around an Undertaker, you can turn the entire group on someone innocent by poisoning them at the right time.",
     "Coordinate with your Demon so that you are not selecting the same players—unless they are a character like the Ravenkeeper, you'll just be wasting your poison for the day!",
     "Targeting characters like the Virgin, Slayer or Mayor can be excellent, but only if they use their ability while they are poisoned. You'll need to convince them to use their ability, or time it right so that they are compromised at the moment they choose to activate.",
     "It's risky, but you can poison your own Demon, and use the lack of death for that night to bluff as the Monk or Soldier. (You should probably warn your Demon you're going to do this!)",
     "If everyone is on board with the idea, try poisoning the Scarlet Woman. If the Imp chooses to kill themselves, the Scarlet Woman will become the new Demon... unless you poison them first! That way, you or a third Minion can become the new Imp and keep the Scarlet Woman in play. Just don't get your Imp killed while the Scarlet Woman is still poisoned!",
     "You will usually be more efficient as a Poisoner by selecting multiple targets around the town rather than focusing on one player for the entire game. You only really need to poison the Fortune Teller on the night they're checking your Demon, for example—then you're free to mess with other characters. This method of poisoning is also more difficult to detect than sticking to one player.",
     "On the other hand, if you only poison one player, that player might end up looking like the Drunk, perhaps hiding the real Drunk, or making it look like a Baron is in play.",
     "On the first night, if you don't know who to poison, poison a player sitting next to the Demon. You know which player is the Demon, and on the off chance that an Empath is sitting next to the Demon, you'll be giving some very damaging information to the good team.",
     "Make use of your Spy! They know who the best targets are and can guide you in the right direction."
    ]
   },
   {
    "heading": "Fighting the Poisoner",
    "items": [
     "The Poisoner is unlikely to target you because of your ability on the first night, since they don't know anyone but their fellow evil players and will be acting blindly. Therefore, you can usually trust that your ability will work correctly on the first night and day. This is particularly important for characters like the Virgin and the Slayer, who only get to use their abilities once, as well as the Washerwoman, Librarian, Investigator, and Chef.",
     "The Poisoner will especially want to target characters who get information over multiple nights, such as the Empath, Undertaker or Fortune Teller. They will also be keen to undermine characters like the Slayer, who can kill their Demon. If you think a Poisoner is in play, be cautious about these characters and their information, especially if they have come out publicly. However, if you believe a player has been poisoned, you can usually assume they were given false information by the Storyteller.",
     "If you are a character that would be unaffected by poison (e.g. Butler, Chef who has gotten their info), you can try to bluff as a juicy target for the Poisoner, ensuring that they don't target anyone else.",
     "Separating the Poisoner from the Drunk can be crucial. Knowing that you have one in play might signal what else is in the game. Uncovering a Drunk might tell you that the Recluse is telling you the truth, or that the Butler might be lying. The Librarian or Investigator, Undertaker, and Ravenkeeper can be the best ways to find out which is in play, but a lot of different people getting wrong information might point to the Poisoner.",
     "Be alert for characters who suddenly start getting inconsistent information, especially if they have recently revealed to the group. For example, an Empath who is still sitting between the same neighbors but is suddenly getting a different number to the previous nights is likely poisoned.",
     "In the absence of more obvious targets, poisoners typically will end up targeting players that are:",
     "Strong or outspoken, especially if they are rallying or leading the good team.",
     "Friends or loved ones—it's hard to resist!",
     "Quiet, or are trying not to attract attention; these look like they have something to hide.",
     "Unlike other Minions, the Poisoner is deadly throughout the entire game so long as they are alive. If you have a lead on a suspected Poisoner, it is always to your benefit to take them out as early in the game as possible. For example, an Investigator may know that one of two players is the Poisoner; it is best to execute them both. Alternatively, two players may be claiming to be the same character; this is usually an indication a Minion is doubling up with an existing good player, and eliminating both of them removes the Poisoner from contention.",
     "Remember that the Poisoner causes information to be misleading, not wrong. If you learn that you might have been poisoned, you might still have had true information!"
    ]
   }
  ]
 },
 "devilsadvocate": {
  "revision": 3803,
  "flavour": "\"My client, should the objection be overruled, pleads innocent by virtue of the prosecution's non-observance of statute 27.B—incorrect or misleading conjugation of a verb. The fact that nine of the jury died last night is simply prima facie, which is, as Wills v. Thule set precedent for, further reason to acquit.\"",
  "ability": "\"Each night, choose a living player (different to last night): if executed tomorrow, they don't die.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Devil's Advocate saves players from execution.",
     "Each night, the Devil's Advocate chooses a player to protect from death by execution. The next day, if that player is executed, the execution succeeds but the player remains alive.",
     "The Devil's Advocate cannot choose the same player two nights in a row, whether or not that player was saved from execution today, and they cannot choose a Zombuul that registers as dead."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Devil's Advocate. They point at any player. Put the Devil's Advocate to sleep. Mark the chosen player with the SURVIVES EXECUTION reminder.",
     "If a player marked SURVIVES EXECUTION is executed, declare that the player was executed but remains alive. (Do not say why.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "At night, the Devil's Advocate protects themself. The next day, the Devil's Advocate is executed but remains alive.",
     "The Devil's Advocate protects the Zombuul. The Zombuul is executed but remains alive, so their life token is not flipped. The next day, the Zombuul is executed again and registers as dead.",
     "The Devil's Advocate protects the Grandmother. The Grandmother is executed but remains alive. Later, the Devil's Advocate protects the Tinker. The Tinker is executed, but the Storyteller kills the Tinker anyway, due to the Tinker ability. Later, the Devil's Advocate protects the Moonchild, and the Judge forces the execution to succeed—the execution succeeds, but the Moonchild remains alive."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Devil's Advocate interferes with due process, keeping nominated players alive even if their execution succeeds. As you can imagine, a clever player with a good sense of timing can use this ability to undermine the good team's strongest ability to hunt down the Demon!",
     "Protect your Demon—if you believe they are due for execution! Since your protection can't work on the same player twice in a row, timing the days you pick the Demon is pretty important—if you leave them high and dry on a day when the town is getting bloodthirsty, that could cost you and the evil team the game! Pay close attention to the good team, their information, and where their suspicion is leading.",
     "If you survive to the final day, set yourself up to be protecting your Demon. (Beware the Minstrel or the Innkeeper being alive at this point though—they may be able to execute you and then interrupt the Demon's ability that way, thus overturning you at the last possible moment.)",
     "Protect yourself and the other Minions. Even though the Demon should really be your top priority, the more evil players alive, the better! This is especially true if you have a Mastermind, who only benefits if they survive when all else fails, or even just an Assassin who hasn't gotten to stab anyone yet. Just like with the Demon, pay attention to who the good team is suspicious of, and try to time who you grant immunity to with their targets.",
     "Protect good players that you think will be executed—this has the advantage of making those players look incredibly suspicious, especially if the good team already knows (or suspects) you are in play. While other effects could save a good player from their execution, a well timed save coupled with a whisper campaign or just old-fashioned good team paranoia will see them turn on the poor schmuck.",
     "You can use your ability to recreate the behavior of good character abilities that protect from execution—for example, the Tea Lady, Sailor or Pacifist. Out of all of these, the Pacifist is the easiest claim since its activation is random, and so the good team cannot try to 'test' you by executing the same player twice in a row—but if you think you can get away with it, your bluff will look extra solid!"
    ]
   },
   {
    "heading": "Fighting the Devil's Advocate",
    "items": [
     "When a player is executed but doesn't die, do whatever you can to determine the cause. There may be a Tea Lady or a Pacifist in play, or the executed player may be a Fool or a Sailor. If you think the executed player was good, you can keep them alive, but if you think that the player was evil and protected by a Devil's Advocate, then execute them again later on.",
     "Execute suspicious players twice in a row. Since the Devil's Advocate can not protect the same player twice in a row, killing a player tomorrow if they survived an execution today is a sure way to circumvent a tricky DA.",
     "If you believe someone is evil and pushing very intensely for the execution of a particular player, wait a day and execute that player tomorrow instead. The Devil's Advocate wants you to execute their protected player, so if you pay attention to which players are pushing hard for particular players to be executed, you can avoid them using their power, whilst still executing the player(s) you want to.",
     "Once you have figured out a Devil's Advocate is in play, hunt them down immediately! Whilst some other Minions can be ignored, the Devil's Advocate cannot. For example, if you learn which player the Baron is, you are probably best focusing your execution attentions on different player, and keeping the Baron alive. Or, if you figure out which player is the Assassin, it may be best to keep the Assassin alive and put all your efforts into hunting the Demon. However, a Devil's Advocate really, really, needs to die for good to win. Hunt the Devil's Advocate down and kill them before focusing your attentions on the Demon if at all possible."
    ]
   }
  ]
 },
 "spy": {
  "revision": 3848,
  "flavour": "\"Any brewmaster worth their liquor, knows no concoction pours trouble quicker than one where spies seem double.\"",
  "ability": "\"Each night, you see the Grimoire. You might register as good & as a Townsfolk or Outsider, even if dead.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Spy knows who everyone is. They appear good, but are actually evil.",
     "If any character has an ability that would detect or affect a good player, then the Spy might register as good to that character. If any character has an ability that detects Townsfolk or Outsiders, then the Spy might register as a specific Townsfolk or Outsider to that player. It is the Storyteller's choice as to what the Spy registers as, even as many characters or both alignments during the same night.",
     "A Spy that registers as a particular Townsfolk or Outsider does not have this character's ability. For example, a Spy that registers as a Slayer cannot slay the Demon."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Spy and show them the Grimoire for as long as they need. Put the Spy to sleep.",
     "Each time the Spy is targeted by an ability that detects or affects good characters, choose what character and alignment the Spy registers as. (Do whatever is appropriate, such as showing a good character token, nodding, giving finger signals, or allowing an ability to work that would normally only affect good, Townsfolk, or Outsider players.)",
     "Remember to keep your Grimoire tidy and show it to the Spy in the correct orientation, so the Spy can easily see who is who."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Washerwoman learns that either Abdallah or Doug is the Ravenkeeper. Abdallah is the Monk, and Doug is the Spy registering as the Ravenkeeper.",
     "The Spy neighbors the Imp and the Empath. The Chef learns a \"1\" because the Spy is registering as evil. Later that night, the Empath learns a \"0\" because the Spy is now registering as good.",
     "The Spy nominates the Virgin and is executed by the Virgin's ability, because the Storyteller chooses that the Spy registers as a Townsfolk. That night, the Undertaker learns that the Drunk died today, because the Spy is now registering as the Drunk."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "If you're reading this having just pulled the Spy token this tip won't help you, but if you're about to play your first game, ask your Storyteller to show you an example of a Grimoire, so you're prepared when they wake you up.",
     "Providing your memory is good, you start the game knowing everything! All characters in play and who they are will be laid out in the Grimoire. Use this information to help the evil team pick good bluffs and take out high priority targets.",
     "It isn't necessary to memorise everything. Some important things to remember can be:",
     "A character that isn't in play, for you to bluff (perhaps more than one, in case you get chance to talk to a fellow Minion), and any information you might need to support your bluff.",
     "Some people the Imp should kill or your Poisoner poison, like the Slayer or Undertaker.",
     "Some people the Imp should definitely not kill, like the Ravenkeeper or Soldier.",
     "Any reminder tokens you think will be important.",
     "Take your time! The Storyteller will show you the Grimoire for as long as you need.",
     "In the Grimoire, you will not only see who everyone is, but the Storyteller reminder tokens. These will allow you to identify who is a Drunk, who your Poisoner targeted, who the Fortune Teller red herring is, who the Demon killed, who the Washerwoman/Librarian is getting their read on, and the alignment of any Travellers. Remember that you may register as good for a Washerwoman or Librarian; if you see this in the Grimoire, you can lean into that bluff early on.",
     "Choosing a good bluff for yourself is easy, because you know all characters that are not in play.",
     "You also have access to information that is hard to guess or obtain as an evil player, like player's characters. This makes you an especially potent Washerwoman, Undertaker or Ravenkeeper, since all of these characters learn that sort of information. You can gain the trust of good players by being able to name their character, especially if they haven't revealed yet, or if they are bluffing as something else.",
     "Bluffing as the Librarian or the Investigator and selecting powerful characters (like the Empath, Ravenkeeper or Mayor) to mark as the Drunk or as an evil Minion will let you undermine these players. As the Spy, you can do this before they come out, which lends credibility to your claim compared to other evil players doing the same type of bluff.",
     "You can provide support to your Demon and other Minions (like the Poisoner) by secretly giving them powerful characters to target early on, neutralizing them before they pose a serious threat for the evil team. In general, you are going to want to have a lot of secret conversations with fellow evil players to communicate the information that you have; prepare a solid alibi to explain why you were whispering.",
     "You will usually register as a good player to characters like the Empath, Chef, and Undertaker. Thanks to this, you will be able to gain the trust of good players much more easily than the other evil characters. This also makes you a great candidate to become the Demon in the later game. Encourage the Imp to pass on their Demonhood to you once you are well established!",
     "You are the only evil player that can activate the Virgin ability. Players who die this way are usually the most trusted characters in the game. Deliberately giving false information and then sacrificing yourself on a Virgin can give you a platform to confuse and mislead the good team. Similarly if you know an Undertaker is in play, you can allow yourself to be executed, so when you register as good to them, they will trust you and your information. This can also be a great way to undermine an undesirable execution (for example, your Demon)—you will die and your execution will take priority over the existing vote.",
     "The Spy is particularly effective for bluffs that require more than one player. For example, you can claim to be the Washerwoman, Librarian or Ravenkeeper and back up your Demon's character claim. (You should probably let your Demon know you're going to do this!)",
     "You will often register as good, which is great if you are sitting near an Empath, or if a Chef is in play. This will help you with your goal of infiltrating the good team and getting them to trust you.",
     "You can telegraph possible bluffs to other evil players, without needing to have a private conversation with them. Like talking about \"stars\" or \"jewels\" in order to let a partner know that you are strong in diamonds in a game of bridge, you can use subtleties of language to hint to your allies what characters they can bluff as. Or, sometimes, just tell them directly. For example, if you publicly say, \"I won't say who, but somebody told me that David is the Monk\", then David might realise what you are doing, and start bluffing as the Monk.",
     "Make sure the Storyteller knows what you are claiming to be—this will enable them to back up your bluff to other players. For example, if you are bluffing as the Butler and you are executed, the Storyteller will know to show the Undertaker the Butler token.",
     "You won't always register as good. Sometimes the town will see you as evil—and that's okay! The last thing you want is for your Demon to be executed because you're too well trusted."
    ]
   },
   {
    "heading": "Fighting the Spy",
    "items": [
     "Detecting the Spy is the first step in fighting the Spy. For example, the Demon kills may be a little bit too efficient. If your Fortune Teller and Slayer swiftly drop dead while your Ravenkeeper and Soldier are unscathed, that is a sign that the Demon knows more than they should.",
     "If you suspect a Spy, you should assume that the evil team knows everything, which means it is now in the good team's best interest to share everything they have. This will allow you to coordinate more efficiently, while also catching out evil players who didn't have their bluff totally prepared.",
     "Pay attention to players who spend a lot of time whispering together, particularly on the first day; while this is not always a Spy and their Demon, they often have more to talk about than the average pair of players.",
     "If you are a Virgin, Undertaker or Ravenkeeper, be wary of players who seem too eager to die and prove who they are. Because the Spy can register as good, this might be their attempt to weasel their way into your good graces.",
     "The Spy is particularly good at bluffing as characters like the Washerwoman or the Ravenkeeper, as these characters detect information that is not usually available to the evil team until those players come out. If you suspect a Spy, keep a close eye on anyone claiming to be these roles.",
     "Characters who detect alignment, like the Empath or the Chef may get information that doesn't seem to add up. This can sometimes be an indication that the Spy is causing the numbers to be off by registering as good.",
     "The Spy will know if they've been seen by the Washerwoman or Librarian as a good player, but they won't know the character. If one of these characters claims to have seen a character that neither of the people they saw are claiming to be, perhaps a Spy misregistered to them. This can be particularly significant if the Librarian saw an Outsider and one of the people they saw is claiming to be a different Outsider—perhaps the Spy took a one-in-four chance, and guessed wrong.",
     "An Undertaker or Ravenkeeper can learn that a player is in fact the Spy. This is usually a lie by the Storyteller and should regarded with suspicion.",
     "The Imp is more likely to kill themselves and pass their Demonhood on if a Spy is in play due to the Spy's ability to integrate themselves into the town. Be wary of any deaths at night that do not make sense."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Alchemist An Alchemist-Spy has no Spy ability & a Spy is in play. After each execution, a living Alchemist-Spy may publicly guess a living player as the Spy. If correct, the Demon must choose the Spy tonight.",
     "Damsel If the Spy is (or has been) in play, the Damsel is poisoned.",
     "Heretic Only 1 jinxed character can be in play.",
     "Magician When the Spy sees the Grimoire, the Demon and Magician's character tokens are removed.",
     "Ogre The Spy registers as evil to the Ogre.",
     "Plague Doctor If the Storyteller would gain the Spy ability, a Minion gains it, and learns this.",
     "Poppy Grower If the Poppy Grower has their ability, the Spy does not see the Grimoire."
    ]
   }
  ]
 },
 "witch": {
  "revision": 3754,
  "flavour": "\"Three drops of goat's blood. A lock of hair, torn in anger. The name is spoken, the shadow cast. Walk left foot first down that brambled path, and don't look back.\"",
  "ability": "\"Each night, choose a player: if they nominate tomorrow, they die. If just 3 players live, you lose this ability.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Witch curses players, so that they die if they nominate.",
     "Each night, the Witch chooses a player to curse. That player dies if they nominate any player on the next day, although their nomination still counts.",
     "The Witch's curse lasts only for one day, but the Witch may curse the same player again and again each night.",
     "As soon as just three players are left alive, the Witch's curse is immediately removed, and the Witch acts no more."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Witch. They point at any player. Put the Witch to sleep. Mark the chosen player with the CURSED reminder.",
     "The next day, if the player marked CURSED makes a nomination, immediately declare that they die. (Nominations continue as normal.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "At night, the Witch curses the Sage. During the next day, the Sage nominates the Dreamer. The Storyteller immediately declares that the Sage player dies. The players still vote to execute the Dreamer, who dies too.",
     "The Witch curses themself. During the next day, the Witch nominates the Demon and dies. The players vote on whether or not to execute the Demon, but there are not enough votes, so nominations continue.",
     "The Witch curses the Klutz. The Fang Gu attacks the Klutz, so the Klutz becomes the Fang Gu. The new Fang Gu is now cursed by the Witch, and they nominate. The new Fang Gu dies and good wins.",
     "The Witch curses the Savant. Later that night, after the Demon kills a player, only three players are alive, so the curse is removed. The Savant may nominate safely.",
     "The Witch curses the Juggler. During the next day, the Juggler calls for the exile of a Traveller. The Juggler lives and may nominate again, because abilities do not affect exiles."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Selecting who to curse is the most important part of being the Witch, and depending on your group and the characters in play, there will be many different factors that will help you decide what that will be. Your fellow Minions and Demon are all equally powerful and disruptive, so make sure to coordinate with them for maximum devastation of the good team—it can be a real bummer to accidentally curse the person the Demon kills that night!",
     "Loud, boisterous players who have a lot to say are great Witch targets! It doesn't take much to antagonize them into nominating if they weren't planning to, and their death will catch them off guard, and often ruin their plans.",
     "Aim for character claims who you want dead. This can include powerful claims like the Savant or Flowergirl, but also characters like the Klutz, who put the good team at incredible risk. Another great option is the Sage—their ability only activates upon death via Demon, meaning that your curse will render them unable to receive their information.",
     "Another good option for cursing is simply players who are regularly nominating. For example, if someone is trying to get another player killed and have nominated them twice already, you can bet they'll probably nominate the third day as well!",
     "Some towns will be savvy to your tricks, and try to rotate the people who nominate to unlikely targets for you as a Witch. They may also want to maximize the amount of information that a potential Town Crier is gaining from those nominations. If you see this sort of trend, go after quieter players or ones who haven't nominated yet, then let the good team do the talking.",
     "Deliberately curse another evil player or yourself to look good. Players who die by Witch are usually going to be seen as good, so sacrificing yourself at the right moment can let you sneak in behind enemy lines and spread discord. (Beware the Oracle if you choose to try this out—they'll detect that evil has died recently and could cast suspicion on you!)",
     "Hide your identity to support bluffs that other evil Minions are in play. When a Witch activates, it is obvious to the town—someone nominates and then they immediately die. If your Demon and another Minion are bluffing as being the Good and Evil Twin, then the reveal that you are in play will undermine that bluff and make it obvious they are lying. Remember that you can curse a dead player—this will hide your ability from the group when necessary."
    ]
   },
   {
    "heading": "Fighting the Witch",
    "items": [
     "You only need to be wary of nominating if a Witch is actually in play, but you might not know this on the first day. Be wary of nominating at all on the first day. If a Witch has proven to be in play due to a player dying when nominating, continue to be wary of nominating.",
     "Encourage the quieter players in the group to nominate. Quieter players, or players who do not usually nominate, are less likely to be targeted by the Witch.",
     "Do you have a reputation for nominating? Are you loud, boisterous, and a leader within your town? Are you frequently targeted in game for your dashing good looks and incredible skills? You just might be Witch bait! Witches tend to curse players that lead the group, so if this is you, don't nominate unless somebody else has died due to the Witch already.",
     "You don't need to be concerned about the Witch, if it isn't even in play! Because the Minions in Sects & Violets act in obvious ways, you will typically know when a Witch is in play due to a process of elimination. For example, if there is only 1 Minion in play, and two players are claiming that the other is the Evil Twin, then you can be pretty certain that the Minion is the Evil Twin, and not the Witch. If there are 2 Minions in this game, and someone is claiming to have been changed into a different character last night, and someone is claiming to have been made mad yesterday, you can assume that the Minions are a Pit-Hag and a Cerenovus. No Witch, no worries.",
     "People who die by due to the Witch are most likely good. The Witch, particularly if the player is a beginner, will typically curse good players. And powerful good players at that. If the Savant, Flowergirl, or Clockmaker dies when they nominate, you can safely assume that those players are good, and telling the truth about the information they receive.",
     "Don't let fear paralyze you—seize the day! Nominating haphazardly and losing 1 or 2 players to the realm of the dead isn't the end of the world. Those deaths certainly helped the evil team get closer to victory, but you still have a chance to execute the Demon. Focus on what you can do to win, not what you should have done earlier on."
    ]
   }
  ]
 },
 "cerenovus": {
  "revision": 3752,
  "flavour": "\"Reality is merely an opinion. Specifically, my opinion.\"",
  "ability": "\"Each night, choose a player & a good character: they are \"mad\" they are this character tomorrow, or might be executed.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Cerenovus encourages players to pretend to be different characters than they actually are.",
     "The Cerenovus chooses Townsfolk or Outsiders that players are mad about being. They must try to convince the group that they actually are this character tomorrow, or else die.",
     "Simply hinting is not enough to avoid death. The player must make a decent effort to convince the group. Mad players are never literally forced to say things they don't want to—but if the Storyteller doesn't hear them make an effort, they pay the price.",
     "Mad evil players might be executed this way, but \"might\" means you can choose not to, to prevent evil from winning by this strategy.",
     "Like the Mutant, an execution penalty counts as the one execution allowed per day."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Cerenovus. They point at any player and at any Townsfolk or Outsider icon on their character sheet. Put the Cerenovus to sleep. Mark the chosen player with the MAD reminder. Wake this player, show them the THIS CHARACTER SELECTED YOU info token, then the Cerenovus token, then the character token of the character they are mad about being. Put that player to sleep.",
     "During the next day or night, if you feel that the mad player has not done their best to convince the group they are this character, you can decide to execute them. Declare this to the group. They die. If you execute them during the day before the normal execution happens, go to the night phase. (There is a maximum of one execution per day.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Cerenovus makes the Barber mad about being the Savant. Tomorrow, the Barber claims to be the Savant, talks to the Storyteller, and tells the group two facts that they made up. When asked whether they are mad, the Barber says \"no\" emphatically, so avoids being executed.",
     "The dead Artist is made mad about being the Sage. The next day, they say nothing about being the Sage. The Artist is executed.",
     "The Cerenovus makes the Flowergirl mad about being the Clockmaker. The Flowergirl says to the group that they are the Clockmaker and learned that the Demon is two seats away from their nearest Minion, but hints privately to other players that they are mad. The Storyteller overhears this and executes the Flowergirl."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Madness is an infliction that can severely hinder the good team, and also a fine art—you can block a player from revealing information, force a player to change their story or double up with another good player, and even get your victim executed if they don't play along. When choosing who to make mad (and about what), think carefully about your preferred outcome!",
     "Target players who have a lot to say. Most games will have those players who are running the show—maybe they've built up trust with other players and have some sway, or maybe they're just very sure they're right. Either way, forcing this sort of player to become mad will hinder them and their ability to coordinate with their allies... or sow seeds of doubt.",
     "If a player is revealing a lot of important information, you can use your madness to neutralize them. The Flowergirl, Seamstress or Oracle will have a hard time revealing their game-changing info if you're forcing them to act as the Sweetheart. Track who people are listening to (publicly or privately) so you can focus on them.",
     "One dastardly move that can really put the good team on the spot is to make them mad that they are a complicated character like the Savant, who receives a lot of information... close to the end of the game. Watching this player scramble to invent 3+ days of information is not only hilarious, but a great distraction for the good team.",
     "When choosing who you make mad, try to be subtle or consistent. Players who are no longer mad will immediately reveal to the group that they were affected by you, and at that point on the good team will be on the lookout for loud, bold madness. A way to avoid this are to consistently choose the same player, making them mad every single day so they have no chance to reveal what you're doing to them, at the cost of restricting your movements to this one player. Another way is to pick subtle, plausible characters for your madness—for example, having someone reveal as an Outsider in a suspected Fang Gu game, or someone who has given inconsistent information reveal as a character like the Snake Charmer.",
     "An advanced way to use madness is to build a consistent narrative. For example, you can force a player to reveal as the Sage.... but it'll lend a little credence to their forced bluff if you had them bluffing as a Dreamer the day before, just like a real Sage would. This allows you to undermine the real Sage without it necessarily coming off as just one of them being mad—the simple logical thread you have created will be something the other players find pleasing and want to hold onto. Another option for a consistent narrative is to feed into the story the evil team is trying to make—for example, if you're trying to convince them a Fang Gu is in play, make people mad they are Outsiders.",
     "If the good team suspects that the Vortox is in play, they will be very reluctant to end the day without an execution. If they don't have any strong leads on potential evil, they may fall back to 'safe' executions—players who have used their abilities (such as the Clockmaker or Artist). Causing a more powerful character to become mad they are one of these characters can see the good team executing them without you having to lift a finger—and if they protest, they might break madness and be executed anyway!",
     "Your ability can also affect dead players! Even if they are dead, they can still be executed should they break madness (meaning the good team does not get to execute someone of their choice instead, and the evil team gets a free night to act). If you know who your Demon is going to kill, hit them with a madness about being the Barber, Sweetheart or Klutz for an extra fun distraction for the good team!",
     "On paper, making someone mad that they are the Mutant seems like a fun trick. In reality, this madness doesn't help you—your target will be forced to reveal they are the Mutant, which obviously does nothing since they (probably) do not have the Mutant ability. The good team will know they are probably afflicted by madness, thus revealing you are in play!",
     "Target evil players deliberately to make them look good. This has some risk associated with it since they can be executed if they don't play the madness effectively, but if the good team believes a player has been targeted by evil abilities, they'll be more likely to trust them. Just... probably warn your Demon before you do it.",
     "Your ability is obvious for the good team—madness is a very public affliction, so the good team will know you are in play pretty confidently after a few days. Keep this in mind if your evil team is bluffing that other Minions are in existence; for example, in a one Minion game, your Demon could not have been shape-shifted by a Pit-Hag if someone died because of your madness, which will expose them as a liar!",
     "This is an advanced tip, but a fun one: The Storyteller is the one who decides how sincere a player is when playing out a madness. This allows for some leniency for newer players, and conversely a difficulty spike for the experienced players who know the game well and understand how madness works. Targeting the latter will give you a better chance of seeing complicated and sincere madness getting played out, since more is expected of them—and it's as entertaining as it is effective!"
    ]
   },
   {
    "heading": "Fighting the Cerenovus",
    "items": [
     "Make sure you understand what \"madness\" means. If you are mad, or if you are dealing with a mad player, knowing how madness actually works is crucial. If the Cerenovus makes you mad that you are a particular character, you must do your best to convince the group that you are this particular character, or the Storyteller will execute you. Tell the group which character you are, if that character receives information, make up some information to tell the group. If another player claims to be the same character, tell the group that they are lying, because YOU are that character. Do whatever you need to do to convince the group that you are the character that the Cerenovus has made you mad about being. An important thing to note, is that simply saying \"I am the Dreamer\", at the beginning of the day for example, then staying quiet, will probably result in your execution. It doesn't really matter \"what\" you say to the group, but your tone, enthusiasm, and the strength of your arguments. If the Storyteller thinks that you are putting in a genuine effort to convince the group that you are the character that you are mad about being, then the Storyteller will almost certainly not execute you.",
     "If you are targeted by the Cerenovus, and you don't put in the effort to convince the group that you are this new character, the Storyteller may execute you. This is sometimes acceptable, or even beneficial to your team. For example, if you are the Oracle, and have a huge amount of information to tell the group about the dead players, but haven't been able to due to being mad, it might be best to ignore the Cerenovus curse, tell the group that you are the Oracle and then tell them your information, and simply be executed as a result. Sometimes, your information is worth more than your life. Similarly, if you are not very competent at being mad about a specific character, the Storyteller may execute you—this is not the end of the world. Play on, you'll have more days to find and execute the Demon.",
     "Beware the Storyteller! When players are affected by the Cerenovus, the Storyteller will often be paying much closer attention to who is saying what. For example, if a player is publicly being mad about being the Klutz (i.e. trying to the convince the group that they are the Klutz), but winks when they think the Storyteller isn't looking, or has a whispered conversation where they tell a neighbor that they are actually the Snake Charmer, if the Storyteller catches them in the act, they may be executed immediately.",
     "Beware evil players! If you are mad that you are a different character, but you decide to secretly tell a player or two in private what your real character is (when you think that the Storyteller isn't looking), you might accidentally be talking to an evil player that snitches on you. This player, if they signal to the group, or if they tell the Storyteller directly what you have told them, can deliberately get you executed.",
     "If you think someone is targeted by the Cerenovus, don't pressure them too much about their information. They may be mad, they may be lying for a different reason. But if you, and a significant number of the group, believes that the mad player is just saying what they are because they are targeted by the Cerenovus, then the Storyteller may execute the player in question.",
     "The Cerenovus can target dead people! The citizens of Ravenswood Bluff can, and sometimes do, execute corpses. It's a weird place. If a dead player has been targeted by the Cerenovus, that player may still be executed for not being mad enough. Since only one execution can occur per day, no nominations may take place, no other player may be executed today, and the night phase will begin.",
     "As a group, you will probably know when a Cerenovus in is play. Players may be executed at odd times. Players may tell the group that they were Cerenovused yesterday, or on previous days, which they can safely do if they are not targeted any more. Pay attention to who claims to have been chosen by the Cerenovus, and backtrack with that information to get clues as to who is good and who is evil. If two people claim to have been chosen by the Cerenovus on the same previous night, then at least one of them is lying, and therefore probably evil. The Cerenovus will almost always choose good players, and will never choose the Demon (it's far too risky!) unless they have a death wish, so you can safely assume that players that have been chosen in the past are not the Demon. Keep these players alive, even if you think they might be a Minion, and focus on killing the Demon."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Goblin The Cerenovus may choose to make a player mad that they are the Goblin."
    ]
   }
  ]
 },
 "pithag": {
  "revision": 3750,
  "flavour": "\"Round about the cauldron go; In the poison'd entrails throw; Toad, that under cold stone; Days and nights has thirty-one; Sweated venom sleeping got; Boil thou first in the charmed pot.\"",
  "ability": "\"Each night*, choose a player & a character they become (if not in play). If a Demon is made, deaths tonight are arbitrary.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Pit-Hag changes players into different characters.",
     "Each night, the Pit-Hag chooses a player and a character to turn that player into.",
     "They can't create duplicate characters. If the character is already in play, nothing happens."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Pit-Hag. They point at any player and any character icon on their character sheet. Put the Pit-Hag to sleep.",
     "If the chosen character is in play, nothing happens.",
     "If the chosen character is not in play, wake the chosen player. Show them the YOU ARE info token, then their new character token, then put them to sleep. Replace their old character token with the new character token. (You may need to turn character tokens upside-down to remind you that a player's alignment is opposite to the color of the token. You may need to remind the player that their alignment is unchanged, by giving a thumbs-up or thumbs-down.)",
     "If a Demon is created, you may choose any players to kill or to protect throughout the night to balance the game. Additional deaths are considered attacks from the Pit-Hag.",
     "If the Pit-Hag changes a Demon into a new Demon, it is best to make no death occur tonight, so the good team gets a clue that the Demon has changed. You can even wake the Demon, see who they choose to attack, and decide that no one dies. If the Pit-Hag creates a new evil Demon, it is best to kill the old Demon and some other player, to signal to the good team that the Demon has changed. If the Pit-Hag creates a good Demon, it is best to kill either Demon (if it is the final night), or to just let two Demons run amok (if it is not the final night)—but since all Demons must die for good to win, use caution."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Pit-Hag tries to turn the Savant into the Sage, but nothing happens because a Sage is already in play.",
     "The Pit-Hag turns the Flowergirl into the Evil Twin. Now, there is a good Evil Twin, so the Evil Twin and an evil player are woken to learn each other's character.",
     "During the final night, the Pit-Hag turns the Oracle into a good No Dashii. The Storyteller kills the evil Demon only, so that only one Demon is alive during the final day."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Your ability changes a player's character, but not their alignment. This means that if you turn a good player into a Witch, they will be a good-aligned Minion. Similarly, if you transform an evil player into the Philosopher, they are now an evil-aligned Townsfolk. Keep this in mind when deciding who to transform - there are benefits to creating evil Townsfolk/Outsiders and even good Minions/Demons, but it can be a nasty shock if you were expecting a new evil player to join your ranks!",
     "Creating new Demons is a unique ability within the Pit-Hag's domain. You can transform your existing Demon into a different type (introducing a Vortox unexpectedly to the game field), but you can also 'move' the Demon by transforming an evil player into a new Demon, and finally you can create a good Demon by transforming any of your foes! Naturally, this power comes with some major drawbacks—the Storyteller will balance any move you make by controlling the deaths that night. Often, 'moving' the Demon will result in the death of an evil player (usually the former Demon)—they will not permit you to continue the game with multiple evil Demons alive! More subtle moves like changing what type of Demon is in play may simply result in no deaths at all, so the good team has an indication that something changed. Finally, while they may allow a good Demon to co-exist, you should be cautious, as that Demon has the ability to kill and every motivation to come after the evil team! (Additionally, be wary of transforming a Vigormortis—the second they are changed into something else, you will lose your ability if you are an undead Minion!)",
     "Create Outsiders! Got a pesky Savant getting lots of helpful info? Turn them into a Sweetheart! Suspect someone is a Sage trying to trick your Demon? Now they're a humble Klutz, and dying isn't looking so fortuitous anymore! Is your Demon a Fang Gu and out of places to hide? Create a new one!",
     "Nerf troublesome Townsfolk by transforming them into less useful Townsfolk for the current game setup. For example, if you have a Vigormortis in play, the Oracle is a particularly dangerous threat, while the Clockmaker's information may not be as worrisome. Alternatively (after warning your Demon), you can turn a player into a conditionally useful Townsfolk like the Sage, neutralizing whatever information they were getting. It might seem easier to simply always turn people into Outsiders, but remember you can only transform someone into not-in-play characters—better to let a little info go by than to fail a transformation because there was already a Barber lurking around.",
     "Coordinate with your evil team to get the most use out of your transformations. Nothing is more frustrating than turning a Townsfolk into something useless and waking up the next morning to see that your Demon had the same idea and killed them. Working together with your Demon and Minions to neutralize multiple targets at once is very effective. Alternatively, you can create a Klutz right as your Demon kills them, catching your victim off guard (since they won't have been thinking about who to trust in the event of their death).",
     "Create Minions! Even good Minions! Characters like the Witch and the Cerenovus are fun, and even when good-aligned can cause a lot of damage. If you have a player who is particularly accusatory or seems to be very certain... and is wrong, give them the power to act on their impulses and sit back to enjoy the carnage. As always, beware—these powers are just as effective on you as they are on good players!",
     "Change yourself! While it will mean the end of your transforming days, there are many moments when turning yourself into another character will change the flow of the game. Have a lot of trust with the good team? Become a No Dashii and take over as the Demon! Want to sneakily undermine the Flowergirl? Transform into the evil Philosopher, then gain the ability of the Flowergirl, making the existing one drunk! Just feeling like a change of pace? Become a Witch, and curse that one player who finally felt safe nominating!",
     "If you did not transform a player one night, get evil players to claim they were transformed into not-in-play good characters, even when they weren't. Players that publicly claim to be transformed tend to be immediately trusted by the good team, since the Pit-Hag usually transforms good players. Or, if you are an evil player that was transformed by the Pit-Hag last night, tell the group that you were transformed... into a good character.",
     "At some stage in the game, stop transforming people. As long as you transform people, the good team will know that you are still alive, since a dead Pit-Hag has no ability. This strategy is particularly useful in a game with only one Minion, or a game where the only other Minion is the Evil Twin. If the good players know that all Minions are still alive, then they also know that all executed players are good. But when they get suspicious that a Minion is dead, from that point onward, they won't know which dead players are good, and which are evil.",
     "If a fellow evil player is claiming to be the victim of the Cerenovus, or they are claiming that an Evil Twin is in play, then their claims may clash with a good player's claim that they were transformed by the Pit-Hag. If there is only meant to be 1 Minion in the game, and that Minion is the Pit-Hag, then claiming to be affected by the Cerenovus will not make sense. Pay attention to your fellow evil players, and don't transform people at night if you want their claims to be believed.",
     "You can transform Travellers... maybe. It's an optional rule that your Storyteller may allow. Be careful though, as if a Traveller is changed into a non-Traveller, their token in the Town Square is changed so everyone will know there is a Pit-Hag in play."
    ]
   },
   {
    "heading": "Fighting the Pit-Hag",
    "items": [
     "If you get transformed by the Pit-Hag into a different character, tell the group what happened immediately the following day. Players will likely believe that you are good, simply because the Pit-Hag targeted you.",
     "So long as transformations happen, you know that the Pit-Hag is still alive. This means that players that are dead are more trustworthy as good players. In a game with only 1 Minion, as long as the Pit-Hag reveals that they are still alive by changing players, you can trust all players that have been executed thus far, since they must all be good.",
     "If characters have previously been transformed, but nobody was transformed last night, either the Pit-Hag has transformed an evil player (who is not telling the group), or the Pit-Hag has chosen an in-play character, or the Pit Hag has died. When no transformations occur, investigate these possibilities and see if they tell you anything useful.",
     "If the number of deaths at night is more than 1, then the Pit-Hag has created a new Demon. Usually, if the Pit-Hag changes the Demon player into a new Demon character, no deaths will occur at night. If the Pit-Hag creates a new Demon player (by turning themselves or a fellow Minion into a Demon, for example), then 2 deaths occur at night... and one of those deaths is likely a Demon! When these unusual death patterns occur, assume that the Demon has changed type—it may now be a Vortox, when there was no Vortox previously, or it may now be a Fang Gu when it was previously a No Dashii, which means Townsfolk that were poisoned are poisoned no longer.",
     "Remember that if you change character, you don't change alignment. If you are a good player, and are transformed into the Witch, you are still good—and can now use your Witch power to curse people... maybe even some evil players if you are lucky. If you are a good player, and are transformed into a Demon, then you are a good Demon—you can use your ability to kill players at night, and possibly kill the evil Demon this way. If you do become a good Demon, remember that good only wins once all Demons are dead, including you, so both you and the evil Demon will need to die in order for good to win.",
     "The Pit-Hag's ability only creates not-in-play characters—bluff as an undesirable character so the Pit-Hag doesn't try to transform people into it. For example, if you bluff as the Sweetheart, then the Pit-Hag will not try to turn Townsfolk players into the Sweetheart, and may instead accidentally choose an in-play character... which means no transformation happens. Even if the Pit-Hag creates new characters, by bluffing as an undesirable character, you can almost guarantee that the Pit-Hag will avoid creating that particular undesirable character."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Cult Leader If the Pit-Hag turns an evil player into the Cult Leader, they can't turn good due to their own ability.",
     "Damsel If a Pit-Hag creates a Damsel, the Storyteller chooses which player it is.",
     "Goon If the Pit-Hag turns an evil player into the Goon, they can't turn good due to their own ability.",
     "Heretic Only 1 jinxed character can be in play.",
     "Leviathan The Leviathan cannot enter play after day 5.",
     "Ogre If the Pit-Hag turns an evil player into the Ogre, they can't turn good due to their own ability.",
     "Politician If the Pit-Hag turns an evil player into the Politician, they can't turn good due to their own ability.",
     "Summoner If the Summoner creates a second living Demon, deaths tonight are arbitrary.",
     "Village Idiot If there is a spare token, the Pit-Hag can create an extra Village Idiot. If so, the drunk Village Idiot might change."
    ]
   }
  ]
 },
 "assassin": {
  "revision": 3805,
  "flavour": "\"...\"",
  "ability": "\"Once per game, at night*, choose a player: they die, even if for some reason they could not.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Assassin kills who the Demon cannot.",
     "Once per game at night, the Assassin can kill a player. This player dies, even if they are protected from death in any way, such as from an ability.",
     "The Assassin ability is affected by drunkenness and poisoning, as normal.",
     "If the Assassin attacks the Goon, the Goon dies and turns evil."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Assassin. They either shake their head no or point at any player. Put the Assassin to sleep.",
     "If the Assassin chose a player, that player dies—mark them with the DEAD reminder. This cannot be prevented in any way (except if the Assassin doesn't have their ability, such as if they're drunk or poisoned). The Assassin loses their ability—mark them with the NO ABILITY reminder and remove their night token from the night sheet. (The Assassin won't wake again.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "For the first three nights the Assassin wakes, but chooses not to act. During the fourth night, they choose to kill the Fool. Even though the Fool still has their ability, the Fool dies and stays dead.",
     "The Tea Lady neighbors two good players. The Assassin chooses to kill one of the Tea Lady's neighbors, who dies even though they were protected by the Tea Lady.",
     "The Minstrel is in play. The Mastermind dies by execution. That night, the Assassin chooses to kill the Moonchild, but they do not die, because the Assassin is drunk due to the Minstrel.",
     "The Assassin, who was drunk due to the Courtier, chooses to kill the Goon. The Assassin has no ability, so the Goon remains alive but turns evil."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Few Minions hold the power you have. Absolute control over life and death. No protection will keep players safe from your machinations (unless you get drunk—don't do that). Enjoy the terror you wield over the good team, and strike into their heart at the worst possible moment!",
     "Kill players that your Demon cannot get to. Is that Exorcist blocking your Demon from acting? Not anymore. Is that Pacifist under the protection of an Innkeeper? Child's play. A smug Sailor causing you problems? Make this night their last. Nothing stops your blade, so you might as well take full advantage and go after the players that think they are untouchable.",
     "Kill to confuse death count and mask the type of Demon that is in play. If the players suspect a Zombuul, you can kill on a night the Demon cannot, which will confuse things (especially since your ability can mimic the kill of a venomous Pukka). Another useful example is to cover for a charging Po—the good team won't see the extra deaths coming, making it extra devastating when unleashed.",
     "Coordinate with your Demon on who they would like you to kill. This is especially true of hungry Demons like the Shabaloth and the Po who can kill multiple times per night, but it's nearly always worth discussing to avoid doubling up with them. Your extra kill is powerful, and it'll be a real bummer to 'lose' it because you and the Demon both went after the same target.",
     "If you don't know who to kill, or if you feel like being particularly tricky, you can kill yourself (or kill a fellow evil player) at night to make that evil player look like a good player. Since it is rare for an evil player to die at night, the good team will usually assume that any player that dies at night is good, trusting that player's information and basing their future strategy on that assumption. This is particularly damaging if you can undercut a good player's ability in the process. For example, if you know that an Innkeeper is protecting you at night, and you kill yourself, not only will you look good in the morning, but the Innkeeper will look like they are lying about protecting you."
    ]
   },
   {
    "heading": "Fighting the Assassin",
    "items": [
     "You can't! The Assassin has the opportunity to kill any player of their choice, and that player cannot do anything to prevent that death from occurring. The Innkeeper can't protect them, nor can the Tea Lady, and the Fool, Sailor, and even the Goon will die at the Assassin's hand. As a good player, the best that you can do to combat the Assassin is to notice when the Assassin made a kill and to pick up the pieces afterwards. The good news is that the Assassin can only kill one player per game, unlike the Godfather which can often kill multiple players."
    ]
   }
  ]
 },
 "eviltwin": {
  "revision": 3756,
  "flavour": "\"I'm not Sara! I'm Clara! SHE is Sara! Sara is the evil one! Not me!\"",
  "ability": "\"You & an opposing player know each other. If the good player is executed, evil wins. Good can't win if you both live.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Evil Twin mirrors a good character, and the players don't know which twin is good and which twin is evil.",
     "The Evil Twin is paired with a good player, chosen by the Storyteller, called the Good Twin.",
     "On the first night, the Evil Twin and Good Twin both wake, make eye contact, and learn each other's character.",
     "If the Good Twin is executed, evil wins. If the Evil Twin is executed, the game continues. A dead Evil Twin has no ability, so evil doesn't win if the Good Twin is later executed.",
     "Good cannot win while both twins are alive. Even if the Demon is killed, the game continues. Good will need to kill the Evil Twin as well as the Demon to win.",
     "If a good player is turned into an Evil Twin, they are still a good player, with an evil player becoming their twin. It doesn't matter which twin is which character, what matters is their alignment—the good team can execute the evil player safely, but if they execute the good player, evil wins.",
     "If both Twins are the same alignment, the Storyteller chooses a new Twin."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While setting up the game, choose a Good Twin by marking any good character with the TWIN reminder.",
     "During the first night, wake both Twins. Let them make eye contact. Point at the Evil Twin, then show the Evil Twin token to the Good Twin. Point at the Good Twin, then show the Good Twin's character token to the Evil Twin. Put them both to sleep.",
     "While both Twins are alive, the good team cannot win. If a good-aligned Twin is executed, the evil team wins.",
     "If a Pit-Hag creates an Evil Twin during the final night, either make the other Twin the Demon player or a dead player, so that the good team is still able to win.",
     "It is rarely a good idea to choose a Traveller to be a Twin."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "Both twins are claiming to be the Oracle. The Evil Twin is executed. The game continues.",
     "The Demon dies. The game continues, with no death at night from now on. Two days later, the Evil Twin dies. Good wins.",
     "The Pit-Hag turns the good Sage into the Evil Twin. Their twin is an evil Witch. The good Evil Twin is executed. Evil wins."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Say that the Good Twin is the Evil Twin. Say it again, and again, and again. After all, that's what the Good Twin will be doing!",
     "Claim that you are the same character as the Good Twin. On the first night, you learn the character of the Good Twin, and they learn yours. This is a hint to help you know a character that is safe to bluff as. Obviously, as you bluff as this character, the Good Twin will also be claiming to be this character, so you will double up. However, since the Good Twin will be screaming that you are evil anyway, both of you claiming to be the same character is not incriminating you any further. In fact, bluffing as their character is the safest option—if you bluff as a different character and that character is already in play, then the good players will be certain that you are evil. For example, the Good Twin is the Clockmaker, and the Evil Twin bluffs as the Clockmaker too—the good players know that one of the Clockmakers is evil, but not which one. In the next game, the Good Twin is the Klutz, but the Evil Twin bluffs as the Juggler—the real Juggler reveals who they are, and since the good players know that one of the Twins is evil, they execute the one claiming to be the Juggler, because they also know that one of the Jugglers is evil.",
     "Be passionate, not relaxed. Sometimes it is perfectly OK for a good player to die, so it is perfectly OK for an evil player to play it cool and pretend to not care about being executed. Such is not the case with pretending to be the Good Twin. Since the game ends, and evil wins, whenever the Good Twin is executed, the Good Twin is almost always very vocal and insistent that they not be executed under any circumstances. Their situation is much like the Saint, in Trouble Brewing. So, any Evil Twin that is laissez-faire about being executed, probably will be executed, since a Good Twin would have protested more.",
     "One strategy, although usually not a very good one, is to deny everything. Never claim that an Evil Twin is in play. Claim that the player accusing you if being the Evil Twin is lying. This strategy rarely works, because the good team is faced with a dilemma that has a \"best\" solution... either they believe that the good twin is telling the truth, and execute you (which kills a Minion), or they don't believe the good twin is telling the truth, and execute them (which ends the game and makes evil win). Since the risk of executing the good twin that is accusing you is so high, clever players will almost always execute you as the safer option.",
     "Get the Good Twin executed, however you can. Give false information that indicates that your fellow evil players information is true. Give true information so that you look more trustworthy. Make whatever arguments you need to make so that the good team comes to believe that the Good Twin is actually the Evil Twin. If they are executed, evil wins.",
     "Similarly, if you are an evil player that is not the Evil Twin, do whatever you can to support your ally and to make the Good Twin look suspicious. Give false information that indicates that the Good Twin is evil. If the situation warrants it, you can sometimes give true information that makes the good twin look evil (for example, if the group thinks that a Vortox is in play, you can say you are the Artist, and learnt that the Evil Twin is evil). Support the Evil Twin, and campaign for the Good Twin's execution.",
     "If you are the Demon, cease killing at some stage, to pretend that the Demon was executed that day. Normally, if the Demon is executed, the game ends, but with the Evil Twin in play, the game continues (the Evil Twin character says that while both Twins are alive, \"Good can't win\"). So, when the Demon is executed, the night phases continue without any deaths, and the good players quickly figure out who the Demon was—the player that was executed yesterday. However, if you are still alive, and choose to attack dead players at night, it will make it seem like the Demon has been executed already... and the poor schmuck who was the last player executed will be the only suspect!",
     "If you are the Demon, feel free to try riskier bluffs that you may not otherwise feel fully capable of succeeding with. Since the game continues if you die, it matters less than normal if you are executed. Having an Evil Twin in play, it might be a good opportunity for you to bluff as the Savant or the Dreamer, the Snake Charmer or the Flowergirl if you are not normally confident in doing so.",
     "It is rare, but if there is no Evil Twin in play, 2 evil players can both bluff as the Good Twin. If both are claiming to be the Good Twin, then the good players will assume that one of them is the Evil Twin, and eventually execute one of them. Since both players will be claiming to be the Good Twin, and both claiming that the other is the Evil Twin, then it is best that the Twin that the evil team actually wants to die makes themself look a little bit more evil than the Twin the evil team wants to live. In Sects & Violets, to bluff that there is an Evil Twin in play when there isn't may require that the real Minion(s) doesn't use their ability in an obvious way. For example, if there is only one Minion in play, and you claim that the Minion is an Evil Twin, but a player dies from a Witch curse, everyone will know you are lying.",
     "If there is no Evil Twin in play, an evil player can bluff as the Good Twin, and claim that a particular good player is the Evil Twin. Obviously, this player will have no idea what you are talking about, and deny that they are either the Good Twin or the Evil Twin, so beware. However, if you bluff well, you might be able to get that player executed, and have them look evil (and yourself good) for the rest of the game. In Sects & Violets, to bluff that there is an Evil Twin in play when there isn't may require that the real Minion(s) doesn't use their ability in an obvious way. For example, if there is only one Minion in play, and you claim that the Minion is an Evil Twin, but a player dies from Cerenovus madness, everyone will know you are lying."
    ]
   },
   {
    "heading": "Fighting the Evil Twin",
    "items": [
     "If two players claim that each other are the Evil Twin, then you can safely assume that you have an Evil Twin in play. If there is only one Minion in this game, you know you are safe from the Witch, the Cerenovus and the Pit-Hag.",
     "Once you have determined that an Evil Twin is in play, because two players are claiming that the other is the Evil Twin, then there is no rush to execute either of them. If you make a foolish decision early in the game and execute the wrong Twin, good loses. It is best to wait for at least a few days, or even to the final third of the game, before choosing which Twin to execute. By that time, you will have as much information as possible with which to make your decision.",
     "The good team MUST execute the Evil Twin in order for the good team to have a chance at winning. And they must NOT execute the Good Twin, or good immediately loses. As a group, put the majority of your attention and deduction skills towards finding out which Twin is which. Ignore the question of who the Demon is until you have found out who the Evil Twin is. If you kill the Demon, the game continues anyway, and you also need to execute the Evil Twin to win. Since evil will win if the Evil Twin and the Demon are both alive when just 3 players are left alive, you may need to kill the Evil Twin before you kill the Demon!",
     "Compare both Twins' information, to determine which Twin is which. If both Twins are claiming to be the Artist but are giving conflicting information, follow each of their claims and see if you can determine which one is true. The Evil Twin is the one who is lying. If both Twins are claiming to be the Juggler, but their information conflicts, see if you can determine which Twin's information is accurate. The real Juggler should be the one with accurate information.",
     "Certain Townsfolk characters can directly help the good team figure out which Twin is which. A Town Crier can detect when the Evil Twin nominated. A Juggler can guess that the Evil Twin is, and learn that night if they were correct. A Seamstress can determine whether a Twin is the same alignment as a non-Twin character. A Clockmaker may be able to gain information on who the Demon probably is (based on their proximity to the Evil Twin), then reverse engineer this information to find out who the Evil Twin is. The Artist can ask directly. However, if you are the Dreamer, don't choose to dream about either Twin—any Storyteller worth their salt will tell you that the player is either the Evil Twin, or the character that they are claiming to be.",
     "If only 1 person accuses a player of being the Evil Twin, trust the accuser, not the accused. Most Evil Twins will also claim that their accuser is the Evil Twin, but not always. In the situation where only one player is accusing another of being the Evil Twin, you are faced with a choice: either trust that the accuser is telling the truth and kill the accused, the possible consequence being that you have killed a Minion; or, you can trust that the accused is telling the truth, and execute the accuser, with the possible consequence that you lose the game. It is far too risky to kill the accuser, at least until you have damning evidence against them, so if you must kill one of them, execute the accused.",
     "When killings stop happening of at night, you have almost certainly executed the Demon. Since the game continues when the Demon dies (the Evil Twin's ability says \"Good can't win\" whilst the both Twins are alive), then once the killings stop, the Demon is probably dead. The most recent player executed, is almost certainly the Demon—they were killing at night, and now that they are dead, they cannot do so any more."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Plague Doctor If the Storyteller would gain the Evil Twin ability, a player becomes the Evil Twin."
    ]
   }
  ]
 },
 "mastermind": {
  "revision": 3806,
  "flavour": "\"The tentacles of that monster are nailed to the doors of the church. Mothers and children are dancing in the street. Excellent. Everything is proceeding exactly as I have planned.\"",
  "ability": "\"If the Demon dies by execution (ending the game), play for 1 more day. If a player is then executed, their team loses.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Mastermind can still win after the Demon is dead.",
     "If the Demon dies by execution, the game continues. The players do not learn that the Demon died. The following day, if a good player is executed—whether or not they die from it—then evil wins. If an evil player is executed or nobody is executed, then the good team wins.",
     "A dead Demon does not get to attack. They lose their ability, as normal. During this extra night and day, other characters' abilities function as normal.",
     "If the Demon dies and just two players are left alive, the game still continues for another day—evil does not win from two players being alive, and good did not win by killing the Demon. The Mastermind ability says \"play for one more day,\" and abilities override standard game rules."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the Demon is executed and dies, and the game would end, continue playing the game. (Add a shroud as normal. Do not say that the Demon has died.)",
     "Tomorrow, if a good player is executed, declare that the game ends and evil wins, but if an evil player or no player is executed, declare that the game ends and good wins."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Shabaloth dies. The next day, the Professor is executed and dies. Evil wins.",
     "The Po dies. The next day, the Godfather is executed but remains alive because they were protected by the Devil's Advocate. However, since an evil player was executed, good wins.",
     "The Zombuul is executed and appears to die. The Mastermind's ability does not trigger yet, because the Zombuul's execution did not make the game end. When the Zombuul is executed a second time and dies for real, the Mastermind's ability triggers, and the game continues for one more day.",
     "There are three players alive. The Demon dies. The following day, with just two players alive, good decides not to execute. When night falls, just two players are left alive but the Demon is dead, so good wins."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Mastermind is a Minion that continues the sinister intentions of the Demon even after their death, giving the evil team a second chance at victory. You play the ultimate long game, striving to outlive even your own team... all while never announcing your presence at all.",
     "Stay alive, pretty much at all costs—your ability is the evil team's backup plan and last ditch resort, and it won't activate if you're dead in the dirt. Coordinate with your Demon for a strong bluff and ingratiate yourself with the good team—good options for you are roles that don't act at night (so you don't attract the suspicion of a Chambermaid) and who the good team would want to protect, like the Pacifist, Tea Lady or Minstrel.",
     "As a Mastermind, you know that timing is everything. The good team knows you might be lurking about, and if they're confident they've killed the Demon, all they have to do to tank your plans is not execute. To outwit them, get the Demon executed at a time when the good team doesn't suspect that you are in play. In general, this means the execution should happen earlier in the game (most Demons will survive past a few days), or if they believe the player they're executing is not the Demon. Bad Moon Rising is the only edition where your Demon can die on day 1 and that can be a good thing!",
     "Encourage your town to embrace executions! While most good teams won't need any extra help to kill indiscriminately, making sure that they're executing aggressively every day will have them primed to keep executing once the Demon is dead and gone. You don't want them chickening out of your last chance at victory! Remind them that executions gain information (testing the claims of a Sailor or Tea Lady, looking for the presence of a Devil's Advocate), and that depending on the Demon, the good team really can't afford to waste any chances to get their hands on evil players anyway. This is all true, which makes you look even more good and trustworthy!",
     "Convince the good team there's a different Minion in play to yourself. Bluff as an Outsider to simulate the presence of a Godfather. Blame an unusual death count on the presence of an Assassin (as opposed to a Gambler, Gossip or Tinker activating). If a player is executed, but does not die? Surely that must be evidence of a Devil's Advocate! If the good team wholeheartedly believes that they know which Minions are in play and it does not include you, then they will feel much more comfortable going for that final execution, especially if you've coordinated with your demon using some of the other tips on this list!",
     "Lull the good team into false sense of security by convincing the Demon (and other Minions) to occasionally avoid killing at night time. Once there has been a night (or two) with no kills, and the good team has learnt that they can safely execute after such a night, they will be much more likely to execute after a night with no kills due to the Demon having been executed.",
     "If the Demon dies by execution, do whatever you can to engineer a player death that night. Tell the Assassin to use their ability. Convince the Gambler to guess your character. Influence the Gossip into making a true statement. Beg the Storyteller to kill the Tinker. If the players believe that the death at night is caused by a Demon, they will be much more likely to execute again tomorrow."
    ]
   },
   {
    "heading": "Fighting the Mastermind",
    "items": [
     "In Bad Moon Rising, all other Minions give some kind of indication that they are in play. The Devil's Advocate prevents players from dying by execution, the Assassin causes an extra death at night time, as does the Godfather. If you can see these tells, you may be able to determine that there is no Mastermind in play. If there is no Mastermind in play, you don't need to be cautious about executing when you are unsure of whether the player is good or evil.",
     "However, if you cannot see evidence of a Devil's Advocate, Godfather or Assassin, you may have a Mastermind in play, and in this case, it is usually best to assume that there is.",
     "If there is a night with no death, be extremely cautious about who you execute the next day. Maybe even don't execute at all. As long as there are deaths at night, there is a good chance that the Demon is still alive... but that may not be the case if the Demon is a Zombuul. In most cases though, a death at night means that you can safely execute the following day, whilst no death at night means that you should investigate the possibility that the player you executed yesterday was actually the Demon.",
     "The Mastermind can't use their ability if they are dead. Execute as many players as you can in the hope of killing the Mastermind before the Demon. Like the Devil's Advocate, the longer the Mastermind survives, the more trouble the good team is in. Kill early. Kill often. Do your best to figure out which players are possibly Minions. And cross your fingers."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Al-Hadikhia If the Al-Hadikhia dies by execution, and the Mastermind is alive, the Al-Hadikhia chooses 3 good players tonight: if all 3 choose to live, evil wins. Otherwise, good wins.",
     "Alchemist An Alchemist-Mastermind has no Mastermind ability & the Mastermind is not-in-play.",
     "Lleech If the Mastermind is alive and the Lleech host dies by execution, the Lleech lives but loses their ability.",
     "Vigormortis A Mastermind that has their ability keeps it if the Vigormortis dies."
    ]
   }
  ]
 },
 "scarletwoman": {
  "revision": 3843,
  "flavour": "\"You have shown me the secrets of the Council of the Purple Flame. We have lain together in fire and in lust and in beastly commune, and I am forever your servant. But tonight, my dear, I am your master.\"",
  "ability": "\"If there are 5 or more players alive & the Demon dies, you become the Demon. (Travellers don't count.)\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Scarlet Woman becomes the Demon when the Demon dies.",
     "If there are five or more players just before the Demon dies—that is, four or more players left alive after the Demon dies—then the Scarlet Woman immediately becomes the Demon, and the game continues as if nothing happened.",
     "Travellers do not count as players when seeing if the Scarlet Woman's ability triggers.",
     "If less than five players are alive when the Demon is executed, then the game ends and good wins.",
     "If five or more players are alive when the Imp kills themself at night, the Scarlet Woman must become the new Imp.",
     "If the Scarlet Woman becomes the Demon, they are that Demon in every way. Good wins if they are executed. They attack each night. They register as the Demon."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the Demon dies and there were five or more alive players immediately before the Demon died, replace the Scarlet Woman token with a spare Imp token, changing that player's character from the Scarlet Woman into the Imp. (They are now the Demon and have the Imp's ability. If they die, good wins.)",
     "That night, wake the new Imp, show them the YOU ARE info token, then show them the Imp token.",
     "In TROUBLE BREWING, there is only one Demon—the Imp. In other editions, there are multiple possible Demons. If the Scarlet Woman becomes the Demon, they become the same type of Demon that died, and they gain this Demon's ability. When this happens, mark the Scarlet Woman with the IS THE DEMON reminder and refer to that Demon's “How to Run” instructions."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "There are seven players alive: the Imp, the Scarlet Woman, two Townsfolk, and three Travellers. The Imp is executed, so the game ends and good wins, because Travellers do not add to the player count for the Scarlet Woman's ability.",
     "There are five players alive: the Imp, the Scarlet Woman, the Baron, and two Townsfolk. The Imp is executed. The Scarlet Woman becomes the Imp, and the game continues.",
     "Lachlan is the Scarlet Woman. The Fortune Teller chooses Lachlan and Sarah, and learns a \"no\". Later, the Imp dies, so Lachlan becomes the Imp. The Fortune Teller chooses Lachlan and Sarah again, and learns a \"yes\"."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The Scarlet Woman is at her strongest when you coordinate with the Demon and figure out a strategy that you both like, since the Demon can safely die. Maybe you accuse the Demon of being evil, and the Demon does everything possible to make the good team think they are indeed evil? This makes you look very good, and trustworthy. Maybe the Demon kills themselves at night and claims to be the Ravenkeeper, saying that you are the character you say you are. Maybe the Demon accuses you of being evil, but does so unconvincingly, so that you look good by comparison. Maybe you and the Demon both claim to be the same character, such as the Mayor? After all, \"one of you must be the Mayor\", right? It doesn't matter which one of you dies, since the game continues with a living Demon either way.",
     "In the early game, staying alive is more important for you compared to other Minions. Whist it doesn't really matter if the Baron, or Poisoner dies early (since they can often cause a lot of disruption early in the game), you will need to survive until the end of the game if you intend to become the Demon at some point. Waiting, listening, then claiming to be a character that you know is not in play often achieves this best.",
     "Timing is important. Remember that if fewer than five players are alive when the Demon dies, the game is over and good wins. If your Demon has a lot of heat on them, and you think that they won't survive to the final day, take action and get your Demon killed while five or more players are still alive... before it's too late.",
     "Whilst you are the Scarlet Woman, you will not register as the Demon. So, if you can get yourself confirmed as such by good characters, such as the Slayer or the Fortune Teller, then become the Demon at a later stage, then the good team will be very confused about the identity of the real Demon, as their information won't add up.",
     "If the Demon is playing well, and seems to be trusted by the good team, there is no need to use your ability. You can play the normal Minion role of spreading false information, breeding distrust among the good players and generally being troublesome whilst ignoring your character ability."
    ]
   },
   {
    "heading": "Fighting the Scarlet Woman",
    "items": [
     "When the Scarlet Woman is in play, the Demon can get away with doing certain things they would not be able to otherwise. For example, they can be successfully executed, or die by a Slayer's ability and the game will continue. If you are certain that you definitely took out the Imp but the game is still going, you should be suspicious that a Scarlet Woman is in play. It is possible for an Undertaker to correctly see the Imp token without being the Drunk!",
     "If the Imp kills themselves at night, the Demonhood must always pass to the Scarlet Woman first before any other Minions. This can allow you to narrow down where the new Demon has ended up if the Imp gets away from you.",
     "The Demon and the Scarlet Woman may coordinate on their bluffs to confirm each other. For example, the Scarlet Woman may claim to be the Washerwoman and \"confirm\" the Demon's claim. This has the benefit of making them both look good, and potentially set up passing on the Demonhood later in the game.",
     "The Scarlet Woman does not register as a Demon, which means characters who detect Demons specifically will appear to get a clean read on them. For example, the Fortune Teller will not detect them, and the Slayer ability will not work on them. Be wary of players who are overeager to be checked or confirmed, especially early in the game.",
     "If you know a Scarlet Woman is in play (e.g. getting a read from an Investigator or a Ravenkeeper), then a good strategy can be to leave them alive. On the final days when three players are left alive, you no longer have to answer the question \"who is the Demon\", but \"did the Demon pass to the Scarlet Woman\". If you think they did, you execute the Scarlet Woman. If you don't think they did, you eliminate the Scarlet Woman from contention and now have a one in two shot at the Demon overall.",
     "Unlike other Minions, the Scarlet Woman can be bolder about targeting their own Demon, and may even deliberately try to get them killed to make themselves look better. If you suspect someone is a Scarlet Woman, pay close attention to who they are targeting, and if their allegiances abruptly change; if they have been targeting a particular player and then change their tune once it gets below five players, then that may very well be their Demon.",
     "The Scarlet Woman is usually a backup plan, not a phase two; if the Demon is well integrated into the town or not under much suspicion, the Scarlet Woman may end up behaving more like a regular Minion, and sacrifice themselves more freely. If you discover a Scarlet Woman throwing themselves on their sword, it can be worthwhile to be suspicious of players who have been considered trustworthy up until that point."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Al-Hadikhia If there would be two Demons, one of which was the Scarlet Woman, the Scarlet Woman becomes the Scarlet Woman again.",
     "Fang Gu If there would be two Demons, one of which was the Scarlet Woman, the Scarlet Woman remains the Scarlet Woman.",
     "Lil' Monsta If Lil' Monsta dies with 5 or more players alive, the Scarlet Woman babysits Lil' Monsta for the rest of the game.",
     "Plague Doctor If the Storyteller would gain the Scarlet Woman ability, a Minion gains it, and learns this."
    ]
   }
  ]
 },
 "baron": {
  "revision": 3846,
  "flavour": "\"This town has gone to the dogs, what? Cheap foreign labor... that's the ticket. Stuff them in the mine, I say. A bit of hard work never hurt anyone, and a clip o' the ears to any brigand who says otherwise. It's all about the bottom line, what?\"",
  "ability": "\"There are extra Outsiders in play. [+2 Outsiders]\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Baron changes the number of Outsiders in play.",
     "This change happens during setup, and it does not revert if the Baron dies. A change in characters during setup, regardless of what happens during the game, is shown on character sheets and tokens in square brackets at the end of a character's description—like [this].",
     "The added Outsiders always replace Townsfolk, not other character types."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While setting up the game, remove any two Townsfolk character tokens and add any two Outsider character tokens. (If you add the Drunk, remember to follow its setup instructions as well.) These Outsider tokens go into the bag instead of the Townsfolk tokens."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The game is being set up for seven players, with five Townsfolk, one Minion, and one Demon. Because the Minion is the Baron, the Storyteller removes two Townsfolk tokens and adds a Saint and a Butler token. In total, tokens for three Townsfolk, two Outsider, one Minion, and one Demon go in the bag for the players to draw from.",
     "The game is being set up for fifteen players, with nine Townsfolk, two Outsiders, three Minions, and one Demon. Because the Baron is in play, the Storyteller must add a Drunk and a Recluse. So, they remove the Monk token and add a Recluse token. Then, instead of adding the Drunk character token, they add the Drunk's “Is the Drunk” reminder token to the Grimoire... because this game, one player isn't a Townsfolk—they are an Outsider: the Drunk. All these character tokens go into the bag for the players to draw from."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Your ability is brought into effect before the game even begins. This means that you have absolutely no responsibility other than to help your Demon win! Have fun! Deliberately claim to be in-play Townsfolk to make them look evil! Tell lies! Make good players look evil and evil players look good by muckraking, double bluffing, or creative tomfoolery. You are emboldened to do whatever you want, since you have nothing to lose!",
     "Since you add Outsiders to the game, and those players will almost always publicly claim to be Outsiders, claiming to be an Outsider as well causes havoc. If a Drunk is in play, only you and a real Outsider have claimed to be Outsiders—in this situation, the good team will know that a Baron is in play, but will think that you are actually an Outsider, since there appear to be 2 more Outsiders than usual. If, however, there is no Drunk in play, then there will appear to be three more Outsiders than usual in the game, and the good team will probably want to execute all three Outsiders, since they know that at least one is evil—and being responsible for the executions of three players (including yourself) is a great way to start any game and give your team the advantage.",
     "Deliberately double up with an in-play character that you want to undermine. Since it does not matter if you die, claiming to be a Fortune Teller or an Undertaker or even a Mayor when that character is already is in play causes the good team to look upon you both with suspicion. They may think you are evil, but they will usually be suspicious of the other player as well, and not trust any information they give.",
     "Claiming that a Baron is in play when there is no Baron in play is a great strategy for the evil team. Claiming to be an Outsider means that the group conversation will turn to figuring out whether or not a Baron is in play. If the good team comes to believe a Baron is indeed in play, then you look like a legitimate Outsider, but the good team will also come to believe that a Drunk is in play, because the Drunk must be the other Outsider. They will not trust their own information.",
     "Better yet, if you claim that a Baron is in play when there isn't, and two evil players both claim to be Outsiders, then it will seem like they are the two Outsiders added by the Baron, and will usually not be executed by the good team. Since good wants to keep good players alive, even good players that are \"confirmed\" as Outsiders are better off alive than dead.",
     "Throw suspicion onto the Outsiders. If you can make the good team think that the Outsiders you added are evil, they will chase their tails looking for signs of a Poisoner or Scarlet Woman!",
     "Be a patsy. If you are executed, the Demon is not. Don't be afraid to die this way, since it gives the Demon a day of safety. Furthermore, if you can look so execution-worthy that characters like the Slayer or Ravenkeeper use their ability on you, then at least they are not using it on the Demon. Even if you nominate the Virgin, you might look evil, but it prevents the Demon from doing so.",
     "If you are not bluffing as an Outsider, heap as much suspicion on the actual Outsiders as possible. They will usually be trusted by the good team, since it's obvious that a Baron is in play, and will need to be killed if you are to win.",
     "One option is getting your Demon to kill you early on—players who die early at night are usually considered good, and you can use this position of trust to go around and talk to players, gathering information and feeding it back to the evil team, while also spreading misinformation. Whilst any Minion can use this strategy, of course, the Baron is particularly suited, since your devastating ability has already been used.",
     "You don't always have to be the fall guy. The last thing you want is for you to look evil and have the Imp to kill themselves and have you as their only escape route!"
    ]
   },
   {
    "heading": "Fighting the Baron",
    "items": [
     "If the number of Outsiders is different to what it should be by default (e.g. you have three Outsiders but were expecting one), then you probably have a Baron. At this point, you have several options:",
     "If you believe all of the Outsider claims, keep them alive! These are basically confirmed good players even if they don't have fantastic abilities.",
     "If you are not certain there is a Baron, then it probably best to take out the Outsiders quickly; it could actually be evil players bluffing to create the appearance of extra outsiders to avoid suspicion.",
     "If you believe the Outsiders, but the count isn't quite right, then one of the Townsfolk is probably a Drunk, and you should be trying to figure out who they are as soon as possible.",
     "The Librarian, Investigator, Ravenkeeper and Undertaker are all characters that greatly help you deduce the presence of a Baron.",
     "Unlike other Minions, the effect the Baron has on the game is pretty obvious; you will soon notice if there are Outsiders when there shouldn't be, or more of them when expected. Determining that there is a Baron is actually great news, since it means (especially in smaller games) that there is less likely to be a Poisoner, Spy or Scarlet Woman.",
     "Because they don't benefit as much from staying alive as much as other Minions, Barons will often tend to be bolder and more aggressive with their bluffs or plays. A Baron does not fear death; they will deliberately double up with another player, try to get the first nomination of a Virgin, antagonize a Slayer, or otherwise just try to sow chaos. If you think a player might be having a little bit too much fun with the chaos they seem to be creating, they may be a Baron!",
     "Unlike the other Minions, the Baron's effect on the game happens before anything else and cannot be changed. What this means is that unlike other evil players, it isn't completely necessary to execute them. Taking out an evil vote can be advantageous, but if you have a better option (e.g. a lead on the Imp or Poisoner), then take care of that instead.",
     "Don't forget that the Imp can pass on their Demonhood to a Baron! Ignoring the Baron until it is too late might put you in a difficult position of trying to figure out if they have become the Demon on the final day."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Heretic Only 1 jinxed character can be in play.",
     "Plague Doctor If the Storyteller would gain the Baron ability, up to two players become Outsiders."
    ]
   }
  ]
 },
 "pukka": {
  "revision": 3798,
  "flavour": "\"You truly have been kind in welcoming me into your beautiful home. I am so sorry I accidentally scratched you. A little thing. No matter. But please, take this golden toothpick as a humble token of my regret.\"",
  "ability": "\"Each night, choose a player: they are poisoned. The previously poisoned player dies then becomes healthy.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Pukka poisons its victims, who die at a later time.",
     "When the Pukka attacks, their victim is poisoned immediately. The next night, just after the Pukka attacks again, that player dies.",
     "Unlike other Demons, the Pukka acts during the first night.",
     "The Exorcist prevents the Pukka from waking to poison a player. The Innkeeper prevents the Pukka from killing a poisoned player, then that player is no longer poisoned.",
     "If the Pukka is drunk and chooses a player, that player does not become poisoned, so does not die the following night.",
     "If the Pukka was sober when they chose a player the previous night, but is drunk at night, that player does not die. But when the Pukka sobers up, the poison resumes and kills the player at night."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Pukka. They point at any player. Put the Pukka to sleep. The chosen player is poisoned—mark them with a POISONED reminder.",
     "Each night except the first, the other player marked POISONED dies—mark them with a DEAD reminder, then remove their POISONED reminder.",
     "Players that the Pukka kills are still poisoned at their time of death. If you are using characters from other editions, you may need to keep the POISONED reminder by the DEAD reminder until their death ability is resolved. For example, if the Pukka kills the Sage, the Sage may get false information due to being poisoned by the Pukka."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Pukka poisons the Chambermaid. The Chambermaid gets false information. The next night, the Chambermaid dies.",
     "The Pukka poisons the Fool. The next day, the Fool is executed and dies because they have no ability. The next night, nobody dies and the Pukka poisons the Gossip. The next night, the Pukka is drunk and tries to poison the Tinker, but does not. The next night, the Gossip dies because the Pukka is sober.",
     "The Pukka poisons the Pacifist. The next night, the Exorcist chooses the Pukka to not wake tonight. The Pacifist dies, but the Pukka does not wake to attack tonight.",
     "The Moonchild is executed, dies, and chooses the Courtier. That night, the Pukka chooses the Moonchild. The Courtier does not die because the dead Moonchild is poisoned."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The devious Pukka is the deadliest Demon in Bad Moon Rising for its viciousness and cruelty. All the other Demons give the town the courtesy of a single night; the Pukka has no such patience, sowing chaos into the town from the first night, selecting their first victim before the Townsfolk even get a chance to act. The Zombuul may be a little hardier than you, and the Shabaloth and Po may kill more effectively, but they are vulnerable to the most deadly weapon the good team wields: information. Not only do you kill but you neutralize your victims, forcing them to spend their last days in delirium, their information confused and the danger they once posed reduced to nothing. The good team always hopes you are not in play, lest they have to spend the whole game doubting all of the information that would normally lead them right to your door.",
     "Factor in who you want to poison as well as who you want to kill. An aggressive and talkative Chambermaid who doesn't realize their last day of information is wrong can do a lot of legwork for you beyond the grave. If you get very lucky, you could catch an Exorcist or Courtier out before they catch you, or you can expose an Innkeeper's patrons to your Godfather or a Moonchild curse with a little bit of a good timing. You are the only evil player in Bad Moon Rising who has the ability to befuddle your target's information, so why not take full advantage?",
     "Target players who you don't think are going to be executed the next day. If the good team executes your poisoned victim, then there'll be no death that night from you... which wily good players might use to detect that you are in play. A badly timed execution will leave you scrambling to play catch up for the rest of the game!",
     "Target players who the good team suspects are bluffing being immune to execution, like the Sailor, or a Tea Lady and her neighbor. Even with the lack of death the following night, it will look like they faked their ability using a Devil's Advocate, and can even lead the good team to believe they are in fact a Zombuul. (And any day the good team spends executing dead players is a good day for you!)",
     "Your poison cannot be blocked by anything but the wily Goon, but characters can still be protected from death at night by characters like the Tea Lady or Innkeeper. You have nothing to fear from a Fool or a Sailor, but choose carefully nonetheless—it won't do to miss a kill, especially since you're competing with the Shabaloth or Po. Reliable and methodical should be your goal.",
     "Try to mask the fact that there is a Pukka in play for as long as possible. Once the good team know you are in play, they can start backtracking your poisoned information, undoing all your hard work! While it might seem like bluffing a Zombuul would be the obvious choice, it can in fact be easier to mimic a Po or even a Shabaloth with the help of an Assassin or a Godfather... or just some risk taking Townsfolk. For example, if you know a Gossip statement will produce a death that night, that can be the time to have your minions act, creating multiple deaths that mimic a charged up Po attack. While they may track you down eventually, the goal is that by the time they do... it's too late for them to stop you."
    ]
   },
   {
    "heading": "Fighting the Pukka",
    "items": [
     "The first step to fighting the Pukka is figuring out the Pukka is in play. Look for suspicious deaths at night, such as the Fool dying early, or Sailor dying at all. Or, consider that when nobody dies at night time, that it was due to the Pukka target being executed that day instead. If a pattern forms around these two signals, you almost certainly have a Pukka in the game.",
     "Once you have figured out that a Pukka is in play, you'll need to do some informational backtracking. Each player that died last night was poisoned the day and night beforehand. A dead Tea Lady has a reason that their ability did not work while alive. A dead Gambler has a reason that they did not die when they picked a player the night before. A dead Chambermaid got false information the night before last. A dead Exorcist might have actually chosen the Demon on a night where players died. Backtracking can be complicated, since what happened the night before last is more difficult to remember than what happened last night, but will grant enormous information if you can do it.",
     "If the Pukka is in play, nobody is safe. The Fool and the Sailor cannot be protected by their character ability etc. Also, since the Pukka chooses who to kill a full night earlier than normal, it is beneficial for all good players to reveal their characters and information to the group publicly as soon as possible. Sometimes, with other Demons, it can be beneficial for some good players to not reveal who they are, so that the Demon attacks certain players and leaves others alone—but with the Pukka, this is not the case. Reveal everything, and work as a team to bring that pesky poisoner to justice!",
     "If you have no idea which players are evil, execute players who you think are poisoned. All things being equal, it is best to execute a good player who is poisoned by the Pukka than a good player that is not, because when you execute a Pukka victim, nobody dies due to the Demon that night. Obviously, it is better to execute evil players, but if you have no information about who is good or evil, err on the side of voting to execute players that seem to be poisoned."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Summoner The Summoner may summon a Pukka on the 2nd night instead of the 3rd."
    ]
   }
  ]
 },
 "nodashii": {
  "revision": 3744,
  "flavour": "\"By the sins of Arnoch, I feel thy laden stench. By the cursed sun and her foul legion of tiny grinning gods, I corrupt thee. By the blessed night and the hidden depths of the horrid and unholy sea, I end thy squalid life upon this plane.\"",
  "ability": "\"Each night*, choose a player: they die. Your 2 Townsfolk neighbors are poisoned.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The No Dashii poisons their neighboring Townsfolk.",
     "The No Dashii's closest clockwise and counterclockwise Townsfolk neighbors are poisoned, regardless of whether they are alive or dead. If a No Dashii dies or otherwise loses their ability, then those two players become healthy. Two Townsfolk players will always be poisoned this way, as neighboring Outsiders, Minions, or Travellers are skipped.",
     "If a new player becomes the No Dashii, or a poisoned Townsfolk changes into a non-Townsfolk character, the players who are poisoned may change immediately based on who the neighbors of the No Dashii are."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While preparing the first night, the two Townsfolk neighboring the No Dashii become poisoned—mark them with POISONED reminders.",
     "If a Townsfolk poisoned by the No Dashii becomes a non-Townsfolk character, or the No Dashii turns into a different character, or if a new player becomes the No Dashii, the new neighbors of the No Dashii become poisoned, and the old neighbors become healthy—move the No Dashii's POISONED reminders immediately if needed.",
     "Each night except the first, wake the No Dashii. They point at any player. That player dies—mark them with the DEAD reminder. Put the No Dashii to sleep."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "At the start of the game, the No Dashii neighbors a Town Crier and a Snake Charmer. They are both poisoned. A few days later, they are both dead, and the closest alive neighbors to the No Dashii are a Clockmaker and a Barber, but they do not get poisoned by the No Dashii.",
     "Clockwise from the No Dashii sit a Philosopher, a Mathematician, and then a Sage. Counterclockwise from the No Dashii sit a Witch, a Mutant, and then a Seamstress. The Philosopher and the Seamstress are poisoned.",
     "The Pit-Hag changes the dead No Dashii into the Flowergirl. The next night, the Pit-Hag changes the alive Fang Gu into the No Dashii. This new, alive No Dashii is now poisoning their two neighboring Townsfolk."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Find out who your neighboring Townsfolk are. You may be sitting next to Minions, Travellers or Outsiders, so it may not be immediately obvious who you have poisoned.",
     "Once you know who your neighboring Townsfolk are, support them as much as possible. Listen to them. Repeat their arguments to the group. Since they are poisoned, their information is probably false, and spreading their false information will make others look dodgy, particularly when it is not you that revealed the false information originally.",
     "At night, don't kill your neighboring Townsfolk. Since they are poisoned, the longer they stay alive, and the shorter that unpoisoned Townsfolk live, the more misinformation will be in the game, and the more chance you have of winning.",
     "Kill your neighbors, if people begin to think that a No Dashii is in play. Doing this makes it look like someone else is the No Dashii, or at least it makes it look like you are a different Demon than the No Dashii.",
     "If all evil players are spreading false information, then it can sometimes look like a Vortox is in play. Making the argument that the Demon is actually the Vortox makes the remaining good players mistrust their own information, and makes you look good."
    ]
   },
   {
    "heading": "Fighting the No Dashii",
    "items": [
     "The No Dashii's poisoning skips Minions, Outsiders and Travellers. Thanks to this, the No Dashii does not have to be your immediate neighbor in order to poison you.",
     "In rare circumstances, the No Dashii's nearest Townsfolk may change—this would be thanks to characters like the Barber or the Pit-Hag. When this happens, the new nearest Townsfolk will become poisoned from that point on. For example—the Demon is sitting next to a Flowergirl, and next to them is a Savant. The Flowergirl is therefore poisoned. That night, the Pit-Hag turns the Flowergirl into the Klutz. As the Klutz is an Outsider, the new nearest Townsfolk is the Savant, who becomes poisoned from this point onward. Another example—the nearest character to the Demon is their Minion, a Witch, who the Demon swaps with the Snake Charmer. As the new (evil) Snake Charmer is now the closest Townsfolk to the Demon, they are poisoned and the Mathematician is now sober.",
     "There are a few sources of misinformation in Sects & Violets, but if you are a Townsfolk and suspect that your information is being interfered with, a good start is to look hard at your neighbors and see if any of them are suspicious. If the No Dashii is the culprit, they'll have to be close to you.",
     "Depending on the game size, figuring out that a No Dashii is in play as opposed to, say, a Vigormortis, can often be fairly simple. If most of the good players' information is making sense, there is probably no No Dashii in play. However, if a lot of the good team's information is not making sense, you may be facing either a No Dashii or a Vortox. Figuring out whether ALL information is bogus, or just that MOST information is bogus, can make the difference between winning, and losing so bad that people bring it up at parties unrelated for years to come!"
    ]
   }
  ]
 },
 "imp": {
  "revision": 3841,
  "flavour": "\"We must keep our wits sharp and our sword sharper. Evil walks amongst us and will stop at nothing to destroy us good, simple folk, bringing our fine town to ruin. Trust no one. But if you must trust someone, trust me.\"",
  "ability": "\"Each night*, choose a player: they die. If you kill yourself this way, a Minion becomes the Imp.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Imp kills at night and can make copies of itself... for a terrible price.",
     "On each night except the first, the Imp chooses a player to kill. Because most characters act after the Demon, that player will probably not get to use their ability tonight.",
     "The Imp, because they're a Demon, knows which players are their Minions, and knows three not-in-play good characters that they can safely bluff as.",
     "If the Imp dies, the game ends and good wins. However, if the Imp kills themself at night, they die and an alive Minion becomes an Imp. This new Imp does not act that same night, but is now the Imp in every other way—they kill each night, and lose if they die."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Imp. The Imp points at any player. Put the Imp to sleep. The chosen player dies—put the Imp's DEAD reminder by the chosen player's character token in the Grimoire and put a shroud on it.",
     "If the Imp killed themself at night, choose an alive Minion and replace their character token with a spare Imp token, changing their character to the Imp. Wake the new Imp, show them the YOU ARE info token, then show them the Imp token. Put the new Imp to sleep.",
     "At dawn, declare which player died at night. (Do not say how they died.)",
     "If the Imp attacks a dead player at night, let them do so. Whenever a character's ability says \"choose a player,\" that means that any player—alive or dead—can be chosen. The Imp may be planning on bluffing as the Soldier, and this kind of thing helps their bluff look stronger."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "It is the first night. The Imp learns that Evin and Sarah are the Minions. The Imp also learns that the Monk, Chef, and Librarian are not in play. The Imp bluffs as the Chef, then bluffs as the Mayor later in the game. Eventually, the Imp is executed and good wins.",
     "During the night, the Imp wakes and chooses a player, who dies. The next night, the Imp chooses themself to die. The Imp dies, and the Poisoner becomes the Imp."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "There are many strategies for evil players, particularly the Imp, that are covered in more detail in the Player Strategy section. Generally speaking, as the Demon, you want to look trustworthy, spread false information where possible, get your Minions to confirm that you are a good player, and sacrifice them when needed. Take a look at this section for more information.",
     "Stay alive during the day at all costs. Even in games with three Minions, do not assume there is a Scarlet Woman in play. (However, if you talk to your Minion(s) and you learn that there is, then ignore this advice!)",
     "If you are under suspicion, night time suicide is always an option. Killing yourself and passing the Demonhood to a Minion that is looking more trustworthy robs you of the support of their continued voting power, but survival is more important. You can also do this when there is no suspicion on you—people tend to trust players that die at night. Either way, if you die at night, giving false information to the good team the day after, such as claiming to be the Ravenkeeper, can change the course of the game.",
     "Your Minions are pawns to be sacrificed! Kill them! Kill them all! You're the only one that matters!",
     "At the beginning of the game, the Storyteller will give you three possible bluffs to choose from. You can bluff as whatever you want, of course, but these few bluffs are safe. Since the Imp can die at night, and pass the Demonhood to a Minion, both the more passive and the more aggressive bluffs can be useful. If you are new to the game, or don't quite understand how certain characters work, either ask the Storyteller for help, or bluff as a more passive character, such as the Soldier or the Recluse. If you are more adventurous, more high-risk high-reward bluffs such as the Fortune Teller or Undertaker can be risked.",
     "A very bold strategy, to be employed on occasion when playing with players who are more familiar with the game, is to claim to be a character that you did not see as one of your bluffs. If you're bluffing as a character that's really in the game, then maybe the good team will assume that you're just a Baron who didn't learn any out of play characters, and kill the other players instead. Of course, they might decide that you're actually the Scarlet Woman and execute you just to be on the safe side.",
     "When choosing who to kill, you generally want to kill powerful, troublesome, information-gathering Townsfolk sooner rather than later, such as the Empath, Undertaker, Monk or Slayer. Removing their information (or power) from the game early can help you later on. Every so often, deliberately keeping one of these Townsfolk alive until the final day can double-bluff the good players. They may ask this player \"If you are really the Fortune Teller, why are you still alive?\", and kill them.",
     "Also, when deciding who to attack at night, you are best killing the more trusted players earlier rather than later. A Virgin that everybody knows is the Virgin will never be executed, which decreases your odds of being executed later on. A pair of Outsiders that everybody believes are actually Outsiders will need to disappear, because they will not be executed either. On the final day, you will want at least one other player, preferably two, to be looking more suspicious than you.",
     "Send your Minions out on information-gathering missions. Gather as much information as you can about who is who. This will help you avoid attacking troublesome characters like the Ravenkeeper or the Soldier, and the problems that consequently follow.",
     "Talk to your Minions! Coordinate with them, by helping them bluff. Agree that one of you will look as evil as possible, while the other one will take the Demonhood and survive to the end of the game. Find out what your Spy knows. Coordinate with your Poisoner so that you choose different players at night. Let your Baron run wild. Learn if your Scarlet Woman's plan is to kill you, or keep you alive.",
     "There are lots of reasons why you should register as an evil Imp to good players. If this happens, don't despair! Maybe you can convince the group that Empath is drunk? Maybe you can argue that you are that Fortune Teller's \"red herring\"?",
     "If you don't want to kill one night, you can choose a dead player instead. This can also help you bluff well as the Soldier or the Monk, as no death of a night-time makes it look like your Soldier or Monk ability triggered. If no one is dead after the first day, there are no dead players to 'sink' a kill into, but if you're committed to bluffing as one of those characters, just ask your Poisoner pick you!"
    ]
   },
   {
    "heading": "Fighting the Imp",
    "items": [
     "In Trouble Brewing, fighting the Imp is the same as playing the game for the good team, so be sure to have a look at Player Strategy. Killing the Demon wins the game for good. If you have a lead on a possible Demon and another lead on a possible Minion, it's usually best to try prioritize executing the Demon suspects first!",
     "Finding out who the Imp isn't is almost as important as finding out who the Imp is. Confirming other players as good allows you to build trust, put together information, and build a list of suspects... but it also means that you narrow down the field for who is not the Demon. On the final day, there are usually three players left alive, one of them being the Demon—if aren't certain of the Demon but you can say for sure that one of those people is good, then that gives you 50/50 odds to execute the right player.",
     "Characters like the Ravenkeeper or Slayer are especially good at pinning down people as not Demons—while it's exciting to find an evil player with these one shot abilities, finding a good player is just as powerful.",
     "If someone unexpectedly dies at an odd time, or after coming under a lot of suspicion, you may have just seen the Imp kill themselves and pass the Demonhood on to one of their Minions. This is fantastic information, because knowing this person is evil allows you to look at everything they have done to try and uncover the other members of the evil team. This is where information from characters like the Chef, Empath and Investigator become particularly valuable, since you can use this player as a point of reference for pinning down the other evil characters. If those characters are not in play, you still have a lot of options: Who have they been talking to and built trust with? If they are bluffing as an information gathering character, who has their information confirmed or protected—for example, they may have bluffed as the Washerwoman to \"confirm\" the bluff of their Minion and then died at night once people trusted the Minion.",
     "Beware the Scarlet Woman! So long as there are five or more players alive, the Imp will be able to be executed and the evil team will continue. If you think you know who the Imp is, consider holding off on the execution until you have fewer than five players so that her ability cannot activate, thus stopping the Demon in their tracks right then and there.",
     "The Imp's ability to kill means that they can be extremely effective at removing characters that pose a threat to them, and they will do so with gusto. To protect your players getting ongoing information (like the Undertaker) or with powerful one-time abilities (like the Virgin), try to trick the Imp into killing players who are not good choices. For example, a Soldier or Mayor could bluff as a juicy target, letting their abilities soak up the hit. Alternatively, characters like the Saint (who would much prefer to die at night), Recluse, or the Washerwoman could try to attract the attention of the Demon—they will die, but better them than your Fortune Teller!",
     "If you are playing in a game with six or fewer players, the rules for the Demon change slightly. They do not start with bluffs, and they do not know who their Minion is. One fun strategy is to try bluffing as the Minion to another player, and encouraging the Demon to confide in you. If they admit to being the Demon, you can out them to the town for a decisive victory.",
     "Unlike other Demons you may encounter, the Imp's special ability to pass on the Demonhood to their Minions puts them in the unique position of being able to get away with more complicated bluffing strategies, often involving more than one player. When looking for evidence of evil characters, keeping an eye on groups of characters confirming each other. For example:",
     "They could bluff as a Washerwoman/Librarian and confirm their Minion is a Townsfolk/Outsider. (Particularly potent if the Minion is claiming to be the Saint!)",
     "They bluff as the Empath claiming to have two good neighbor shortly before their untimely demise, passing to their neighboring Minion.",
     "They can choose to die and then bluff as the Ravenkeeper, confirming the bluff of their Minion now turned Demon.",
     "They can bluff as the Slayer, \"slaying\" their Minion and then dying. (They can also do this trick with an actually good Slayer, getting them to target the Minion and passing to them after they've been confirmed not the Demon).",
     "They can choose to deliberately kill nobody on a night to allow their Minion to bluff as a Soldier or Monk. People are very likely to trust a Soldier if there's been no kill, making them ideal for taking over the Demonhood later."
    ]
   }
  ]
 },
 "shabaloth": {
  "revision": 3796,
  "flavour": "\"Blarg f'taag nm mataan! No sho gumtha m'sik na yuuu. Fluuuuuuuuurg h-sikkkh.\"",
  "ability": "\"Each night*, choose 2 players: they die. A dead player you chose last night might be regurgitated.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Shabaloth eats two players per night, but may vomit one of them back up the following night.",
     "Unlike most Demons, the Shabaloth attacks twice per night. The night after the attack, the Storyteller may decide that one of the players attacked by the Shabaloth comes back to life.",
     "This can be an alive player that was killed, or a dead player that was attacked.",
     "The regurgitated player regains their ability, even a \"once per game\" ability already used. If they had a \"first night only\" or \"start knowing\" ability, they may use it again."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Shabaloth. They point at any two players, one at a time. Put the Shabaloth to sleep. In the order chosen, each chosen player dies—mark them with DEAD reminders.",
     "Each later night, just before waking the Shabaloth, you can choose one character marked with the Shabaloth's DEAD reminder, and the chosen player becomes alive again—replace the DEAD reminder with the Shabaloth's ALIVE reminder, and remove their shroud. They wake later tonight if they normally would. If they wake on the first night only, they wake now to use their ability. At dawn, after declaring which players died, declare which player is alive again. (Do not say why.)",
     "Since the Shabaloth cannot regurgitate themself—they have no ability when dead—it is best to only rarely make the Shabaloth regurgitate. Once per game, maybe twice, is usually sufficient."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Shabaloth attacks the Gossip, then the Gambler. The Gossip dies, but the Gambler, who was protected by the Innkeeper, remains alive.",
     "The Shabaloth attacks the alive Courtier and the dead Exorcist. The Courtier dies. The next night, the Storyteller decides that the Exorcist becomes alive again. The Exorcist doesn't act tonight—they normally act before the Shabaloth.",
     "The Shabaloth attacks the Tea Lady's neighbor, then the Tea Lady. The Tea Lady's neighbor, who is protected by the Tea Lady, doesn't die, but then the Tea Lady dies."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The mighty Shabaloth is the deadliest Demon in Bad Moon Rising for its brutality and consistency. Neither the Pukka nor Zombuul can match your multiple kills a night on their own, and while the Po can edge you out in numbers on a single night, you take back the crown thanks to their need to charge. The good team can and should rightfully panic when they suspect you are in play; only the accidental regurgitation of one of your victims will give them anything to counter you!",
     "Kill aggressively, and don't give good team a chance to catch their breath. You are not the most... nuanced of Demons, but to be fair, nobody has ever pretended you are. Smash your way through the town like Godzilla on a good day, gobbling up any character claims who can't block you. The Chambermaid can't detect your bluff is phony if you've eaten them. With some clever picks and an ear to the ground about which players are protected at night, you can end this game in half the time of any other Demon.",
     "Alternatively, you may want play a more low-key game. You might be a hideous, ever-hungry monster, but that doesn't mean you aren't capable of a little strategy. Deliberately choosing to hide your second kill can create some confusion about which Demon is in play—the good team will always be paranoid about which Demon is in play if they can't confirm it with any certainty, since relaxing for a moment is exactly when the Po can abruptly strike. This can be helpful for you since the strategies to handle the other Demons are very different to the strategies for dealing with you, and the poor good team will be caught flat-footed once you reveal yourself! It can also help you avoid the debilitating drunkenness of a Courtier (who will be on the lookout for any reliable tell of what Demon is in play)... until you can find them and eat them, anyway.",
     "Did the mean old town execute your Minion? Just for the crime of worshiping an ever-hungry Demon who wants to devour them all? How cruel! How unfair! Luckily for them, you are a unique Demon among your brethren, as your saliva has healing properties. Eat up your Minion's corpse at night to try and get them brought back to life. You will be subject to the whims of the Storyteller... but maybe they'll take pity on you and give you back your beloved Minion, especially if the evil team is struggling. This has the added bonus of making your Minion look really good, since typically you only regurgitate good players.",
     "Sometimes your acid reflux will get the better of you (or the Storyteller will decide you're doing too well), and you'll vomit up a good player, restoring them to life unexpectedly. This can cause a number of issues for you—for one, unless you whip out an incredibly convincing Professor bluff, this will confirm that you are in play, which may be a problem depending on your strategy. More pressing is the fact that the reborn player will most likely be considered good, and other players will trust and believe them without much issue. The best way to counter this is pretty much just to kill them again immediately, preferably before they get a chance to use their ability to learn any new information about anything.",
     "Bluff well, and do what you can to spread false information. It will probably become obvious fairly quickly that a Shabaloth is in-play, and whilst the Zombuul or Pukka disrupt the good team's information by their character ability alone, you have no such luxury.",
     "If the good team doesn't know that you're in play, you can win by convincing the good team not to execute when there are just 4 players alive, killing 2 players that night and reducing the number of living players down to 2 unexpectedly. If you have an Assassin who hasn't used their ability but is still alive, or a foolish Gossip or Gambler who can be convinced to use their ability that night, you can even get this surprise win when there are 5 or 6 players left alive."
    ]
   },
   {
    "heading": "Fighting the Shabaloth",
    "items": [
     "The Shabaloth tends to be an obvious Demon. When they kill twice per night, you can learn fairly quickly which Demon is in play. However, since the Demon kills twice as much as a normal Demon, the game gets to the final day fairly quickly. Once you have figured out that the Shabaloth is in play, turn your attention to figuring out which player it is. Characters like the Courtier, Exorcist, and Chambermaid can help you do this directly, which may be more effective a method than the usual strategy of figuring out who is evil by figuring out who is good—via such characters as the Fool, Tea Lady, Pacifist and Gambler.",
     "If a player is regurgitated, this is great news. Regurgitated players can't be the Shabaloth and typically are good. Sometimes a Minion will be regurgitated, but rarely. So it's generally a good idea to keep regurgitated players alive, don't execute them, and trust that they are who they say they are.",
     "In Trouble Brewing and Sects & Violets, the good team may safely not execute when just 4 players are left alive. Since the Demon can only kill one player, the following day will still have 3 players left alive. In Bad Moon Rising however, this is not the case, since extra deaths may occur at night. If a Shabaloth is in play, and there are 4 (or even 5, if characters like the Assassin or Gambler are alive) players left alive and nobody is executed today, then evil will win tonight. When a Shabaloth is in play, you'll want to be executing players every day, particularly when 4 or 5 players are left alive."
    ]
   }
  ]
 },
 "po": {
  "revision": 3794,
  "flavour": "\"Would you like a flower? I'm so lonely.\"",
  "ability": "\"Each night*, you may choose a player: they die. If your last choice was no-one, choose 3 players tonight.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Po can choose to attack nobody at night, but goes on a rampage the following night.",
     "The Po attacks one player per night, like many other Demons. However, if the Po chooses to attack nobody, then they may attack three players the following night.",
     "If the Po was drunk or poisoned when they chose nobody last night, they still choose three players tonight.",
     "A Po must choose three players when prompted to do so. They cannot choose no one again.",
     "The Po only gets three attacks if they chose nobody. The Po does not get three attacks if they chose to attack someone the previous night, but that player did not die.",
     "The Po doesn't act on the first night, but this night does not count as a night where the Po \"chose no one.\"",
     "If the Exorcist selects the Po, the Po does not act, but this night does not count as a night where the Po \"chose no one.\" However, if the Po chose no one the night before the Exorcist chose the Po, the Po chooses three players the night after the Exorcist chose the Po, because their last choice was no one."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Po. They either shake their head no or point at any player. Put the Po to sleep. If they shook their head no, mark the Po with the 3 ATTACKS reminder. If they chose a player, that player dies—mark them with a DEAD reminder.",
     "If the Po wakes to act while marked 3 ATTACKS, they point at any three players, one at a time. In the order chosen, each chosen player dies—mark them with DEAD reminders. Remove the 3 ATTACKS reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "On the second night, the Po attacks one player. On the third night, the Po chooses to attack nobody. On the fourth night, the Po attacks three players.",
     "The Po chooses to attack nobody, but is drunk. The next night, the Po is poisoned. They choose three players, but none of them die. The following night, the Po is sober and healthy and attacks a player, who dies.",
     "The Po attacks the Moonchild, then the Goon, then the Grandmother. Only the Moonchild dies, because the Po became drunk when they attacked the Goon."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The boisterous Po is the deadliest Demon in Bad Moon Rising for its patience and ferocity. No other Demon can hope to unleash as much devastation in a single night as you are capable of. Unlike the brutal Shabaloth, none of your victims are coming back from the dead unexpectedly. Unlike the Zombuul and the Pukka, you only wait if you choose it. The good team should tremble in fear at the mere thought that you are in play, knowing that at any time, you will unleash hell and leave the town torn asunder.",
     "Playing the Po is all about choosing how you want to kill. You have a few more options available to you than your average demon, and utilizing them well will be key for your victory.",
     "Kill once per night, ignoring the charge ability entirely in favor of consistency. One advantage of this is it eliminates the 'charge' night of no deaths that is your most obvious tell, and makes you almost indistinguishable from a Zombuul or Pukka... at least initially. The good team wasting resources trying to detect a dead Demon or doubting their own information is great for you! The obvious disadvantage is that you kill much less, which gives the good team a little longer to see through your deception and track you down.",
     "Don't hold back—charge and kill consistently. By utilizing your charge ability every single night, you basically get to 'kill two, kill one free'—meaning that you get one more kill than normal across the two nights. If the good team is dead, they won't be able to detect a dang thing! The downside to this method is that it will be pretty obvious that you are in play—you get the most kills in a single night of any character, and the good team will pick up on that. This can back you unexpectedly into a corner, as characters like the Courtier may wine and dine you, making you drunk, or the Gossip can start getting very specific in the statements that they make.",
     "Finally, mix and match! Both methods above are viable depending on the game, but it pays to be flexible—kill once per night for a while, wait until you have three targets earmarked who you know will die, and then unleash your charged kill. Or unleash a charged kill early... but bluff as a Gossip to mask the extra kill, and then kill normally for the rest of the game. By mixing and matching your charged kill and regular kill, you can adapt to the situation as it unfolds—maybe the good team is wily and has a lot of information, and hiding your dDemon identity is crucial. Or maybe they're scattered, and you should finish them off before they have a chance to unite. Either way, you are versatile, so you might as well take full advantage of it. The downside to this method is that timing is everything—you have to plan your moves in advance, which means that if you didn't charge a kill on a night you really need more than one person dead, you could end up in hot water.",
     "Coordinate with the Assassin and the Godfather (and even the good players!) to mask the nights you don't kill. If a death occurs on the night where you are preparing for a triple kill, the good players will usually believe the death was due to the Demon attacking, and this false information will lead them astray about which Demon is in play, and may even make them believe good players are lying when they are not. For example, if you don't kill one night (because you are preparing for a triple kill the following night), but that night, a player dies due to the Gossip having made a true public statement during the day, the good team may believe that the Gossip's statement was false, since they believe that the death was due to the Demon attacking and not the Gossip. Tricky."
    ]
   },
   {
    "heading": "Fighting the Po",
    "items": [
     "Figure out that the Po is in play as soon as you can. Determine how deaths happen due to a night action—1 player dying each night as regular as clockwork implies a Po is in play, as does nobody dying one night then 2 or 3 people dying the next. The Shabaloth usually kills more players each and every night, and the Zombuul and the Pukka often have a night with no death, but without the extra kills the following night. If you figure out a Po is in play, the Courtier can nullify their power effectively, and other good players that kill players, such as the Moonchild, Grandmother, Gambler and Gossip know to be particularly careful.",
     "Good characters that can prevent death need to coordinate well, and use their abilities to the fullest. A Tea Lady, Fool, Innkeeper, even a Goon and Sailor, should be doing whatever they can to use their powers to the maximum, saving valuable lives so that the Po triple-kill doesn't destroy the town.",
     "Always pay attention to how many players are left alive. Once just 5 players are left alive, the Po can win that night if the good team executes nobody that day. If other characters that cause death due to a night action are in-play, that number is even higher. If you think a Po is in-play, and 4, 5 or even 6 players are alive, think seriously about who you will execute that day... it may be your last!"
    ]
   }
  ]
 },
 "zombuul": {
  "revision": 3799,
  "flavour": "\"I do not. Understand. Your ways. Fellow human. Show me. The dirt. Where the holy. Lay. Sleeping. I too. Must sleep. Soon.\"",
  "ability": "\"Each night*, if no-one died today, choose a player: they die. The 1st time you die, you live but register as dead.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Zombuul secretly remains alive while in the grave.",
     "When the Zombuul would die for any reason, they actually don't die, but the Storyteller acts as if they died. The second time the Zombuul dies, they die for real and good wins.",
     "The seemingly dead Zombuul counts as a dead player in almost every way. The player's life token on the Town Square flips to indicate their death. The next time they vote, they lose their vote token. They cannot nominate, they may vote with the Voudon, they're not an alive neighbor for the Tea Lady, and so on. The only differences are that the game continues, the Zombuul still attacks, and the game continues if just two other players are alive.",
     "The Zombuul only wakes at night to attack if nobody died that day. If a dead player is executed, the player can't die again, so the Zombuul would still wake.",
     "If a drunk or poisoned Zombuul dies, good wins. If a \"dead\" Zombuul becomes drunk or poisoned, do not announce that the player is alive."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "The first time the Zombuul would die, they remain alive. Declare that they died, but do not add a shroud to the Zombuul. (Flip the life token on the Town Square, as normal.) From now on, the Zombuul registers as dead.",
     "Each day, if a player dies, mark them with the DIED TODAY reminder. (If the Zombuul \"dies\" by execution, they register as dead, so mark the Zombuul with the DIED TODAY reminder.)",
     "Each night except the first, if any player is marked DIED TODAY, do not wake the Zombuul.",
     "Each night except the first, if no player is marked DIED TODAY, wake the Zombuul. They point at any player. Put the Zombuul to sleep. The chosen player dies—mark them with the DEAD reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Zombuul is executed and appears to die. They cannot attack tonight. A few days later, only two players appear alive on the Town Square. The good team is fairly certain that one of the dead players is the Zombuul, and the game continues until one more player dies.",
     "Nobody died today. That night, the Zombuul attacks. The next day, the Tinker dies. That night, the Zombuul does not wake."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "The sinister Zombuul is the deadliest Demon in Bad Moon Rising for its stealth and survivability. The Shabaloth and Po may kill many and the Pukka may strike with their poison, but they are all disappointingly fragile when the town eventually uncovers them. Not so for you—you're hard to find and harder to kill, and your patience is legendary; you're content to lie among the dead and listen peacefully as the town tears themselves apart looking for a Demon among the living, not ever suspecting that one of the rotting corpses in the graveyard still draws breath. The good team should pray you're not the Demon they're facing, because then no player is safe; the dead and the living alike are all equally and terrifyingly suspect.",
     "You only have the ability to kill at night if nobody has died during the day. This can be difficult, since even though players are dying, it is primarily the good team that is killing them, meaning that a troublesome Exorcist or Courtier hovering around may continue to survive when you badly need them gone. One way to work around this limitation is to speak up for no executions, but the good team may find that suspicious and start questioning your allegiance if you push for that too often. A more reasonable strategy is to encourage executions that you don't think will cause death—for example, a Sailor claim, or the neighbors of a Tea Lady. This gives the good team information, but will also grant you your precious kill... providing the Tinker doesn't drop dead in the middle of the day, anyway. You could also (probably only once) argue for a Mastermind, leveraging the good team's paranoia about whether or not they killed the Demon to have them hold off for a night rather than risking losing the game.",
     "Kill yourself, and hide in plain sight as a dead player! This can be especially effective if the good team thinks a different Demon is in play, since they will ignore the dead as suspects and focus on the living. Even if they do suspect you, choosing to die at the right moment can throw them off your trail—for example, get yourself executed early to \"test\" your Sailor immunity, and blame a Pukka for your death. Alternatively and more simply, you can just choose yourself and die at night—players who die at night tend to be good and considered trustworthy. Finally, you can coordinate with your Godfather to take you out at an opportune time, making it look like there isn't a Zombuul in play and that you are an innocent victim of circumstance. Then, you can use your death as a platform to spread misinformation and confuse the good team... or simply sit back and watch the game unfold.",
     "Rather than dying early, you can instead decide to be a sophisticated undead who lives among the people and lives as long as possible! Surviving this way has several advantages—for one, you can keep bluffing and giving out new information, helping mislead the good team. You're guaranteed to survive death at least once, so you have a backup in the event that suspicion turns on you. Finally, if the good team starts to suspect that you are the Demon in play, you can direct their suspicions to the dead—if they spend an execution or two on your victims, that's an execution or two they can't use on you!"
    ]
   },
   {
    "heading": "Fighting the Zombuul",
    "items": [
     "Pay attention to when and why death happens. If there are deaths at night, but not after a player died by execution, you almost certainly have a Zombuul in your midst. Once you know this, you can do the following...",
     "Suspect the dead. Execute the dead you suspect the most. Talk to the dead to find out whose story is not making sense, and focus on those players. You don't know for certain that the Zombuul is among the dead players, but that is a good place to start. If you can confirm early on that certain dead players are not the Zombuul, you'll have the advantage later in the game.",
     "Execute every single day. Even if you kill good players, at least that is better than executing nobody and having the Demon choose who dies instead.",
     "On the final day, it is unlikely that the Zombuul is among the living. By this point, most Zombuuls will have killed themself at night, or simply been unlucky enough to be executed. Since the Zombuul kills much less frequently than other Demons, the chance that it is already dead when the final day dawns is high. If you have no other information, make sure that the final execution of the game is the execution of a dead player."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Summoner If the Summoner summons a dead player into the Zombuul, the Zombuul has already \"died once\"."
    ]
   }
  ]
 },
 "vigormortis": {
  "revision": 3743,
  "flavour": "\"All doors are one door. All keys are one key. All cups are one cup, but whosoever drinketh of the water that I give shall never thirst, but the water shall be a well springing up into everlasting life.\"",
  "ability": "\"Each night*, choose a player: they die. Minions you kill keep their ability & poison 1 Townsfolk neighbor. [-1 Outsider]\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Vigormortis kills their own Minions, who keep their ability.",
     "Every time the Vigormortis kills a Minion, they die but keep their ability for as long as the Vigormortis remains alive. The Witch, Cerenovus, and Pit-Hag still act each night.",
     "Somewhat like the No Dashii, the dead Minion's closest clockwise or closest counterclockwise Townsfolk becomes poisoned, even if they are dead. If the Vigormortis dies or otherwise loses their ability, then those players become healthy again. One Townsfolk per Minion will always be poisoned this way, as neighboring Outsiders, Minions, or Travellers are skipped. The Storyteller chooses which of the two Townsfolk is poisoned.",
     "All Minions killed by the Vigormortis keep their ability and poison a Townsfolk, not just the most recent.",
     "If a dead Minion becomes a non-Minion character, they no longer poison a Townsfolk and have no ability. If a dead Minion becomes drunk or poisoned, they lose their ability until they become sober and healthy again."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While setting up the game, before putting the character tokens in the bag, remove one Outsider character token and add one Townsfolk character token. (If there are no Outsider tokens to remove, do not add a Townsfolk token.)",
     "Each night except the first, wake the Vigormortis. They point at any player. Put the Vigormortis to sleep. If the chosen player isn't a Minion, that player dies—mark them with a DEAD reminder.",
     "If the chosen player is a Minion, that player dies—mark them with a DEAD reminder and a HAS ABILITY reminder. The closest clockwise or closest counterclockwise Townsfolk to the Minion becomes poisoned—mark them with a POISONED reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Vigormortis kills the Witch. The next day, the player cursed by the Witch makes a nomination, and dies.",
     "The Vigormortis kills the Evil Twin. The Evil Twin neighbors a Klutz and a Flowergirl. The Sage is the next neighbor to the Klutz. The Storyteller chooses that the Sage is poisoned. The next day, the Good Twin is executed, and evil wins.",
     "The Vigormortis kills the Pit-Hag. The Pit-Hag changes a Savant into a Witch. The Vigormortis kills the Witch, who curses and kills a player. The Pit-Hag turns the dead Witch into the Oracle, who now has no ability. The Pit-Hag turns the Vigormortis into a Vortox. The Pit-Hag now has no ability."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Kill your Minions as early as possible. If you kill your Minions at night, they keep their ability. If your Minions die during the day, then they lose their ability. Killing them yourself guarantees that they get to keep their ability for the rest of the game. A Witch, Pit-Hag or Cerenovus that is guaranteed to act each and every night can be an incredible boon for your team, either causing good player after good player to lose their ability by dying (Witch and Cerenovus) or to lose their ability by becoming a different character (Pit-Hag). In Sects & Violets, any way that you can reduce the amount of information that the good team has received by the time that the final day comes around will be helpful.",
     "Be patient, and listen to what the good players are saying. If they are not suspicious of any of your Minions, it is probably best to keep them alive. Each day, your living Minions get to use their vote to help you avoid being executed, and that is very helpful. There is no benefit to killing a Minion until you think that the good team might execute them.",
     "At night, kill players that the good team was planning on executing as soon as possible. If you kill suspicious good players, there is a good chance that the rest of the group will believe that a Vigormortis is in play and that the player that died at night was a Minion. And, if they believe that the good player is a Minion, they will not listen to anything that player says, even believing the opposite of any information they shared before they died, and are unlikely to form a bond of trust with that player. If a Clockmaker or a Town Crier is in play, their information is disrupted because they will base their logic on the false assumption of which player is the Minion. This strategy works particularly well if the good team already has reason to believe that a Vigormortis is the in-play Demon, due to information received via the Dreamer, Savant, or Artist.",
     "Killing the Witch, Pit-Hag or Cerenovus allows them to use their ability independently after they are dead. Killing the Evil Twin means that the good team will lose if the Good Twin is executed. However, since most players will not execute a single, living Twin, they may need your help to convince them to do so. Killing an Evil Twin at night removes the possibility that the good team will learn which Twin is evil and which Twin is good by executing the Evil Twin—and the less the good team knows, the better.",
     "Kill the Evil Twin if you suspect that the good team is going to execute them. It is much better to have them die at night, and leave the good team wondering whether you actually killed the Good Twin instead. The added bonus of a Townsfolk being poisoned is also very helpful.",
     "If you don't know which Minion to kill, choose the one next to a particularly troublesome Townsfolk, so that the Storyteller can poison them. It is often better to have a dangerous Townsfolk alive and getting false information than dead and looking trustworthy.",
     "Since there is one fewer Outsider in play than normal, and you know this, it can be very easy and very effective to bluff as an Outsider. Even better—tell your Minions to bluff as an Outsider. A Minion that dies at night is usually perceived as very trustworthy, so if they claim to be the Klutz or the Sweetheart, then the good team can think there is a lot of misinformation when there isn't. Bluffing as the Sage is also an excellent choice for Minions that die at night."
    ]
   },
   {
    "heading": "Fighting the Vigormortis",
    "items": [
     "Pay attention to who dies at night. If players seem to be dying in descending order of usefulness to the good team, you probably don't have a Vigormortis in play, and should be looking to see whether the Demon is a Vortox, Fang Gu, or No Dashii instead. However, if players die at night in a seemingly random order, or when you think that the group was probably going to execute those players soon anyway... you probably have a Vigormortis in the midst. Watch who dies at night, and what they are saying. If you can figure out which dead players are Minions, you can reverse their information, because most dead Minions will be lying.",
     "It is often easiest to figure out that a Vigormortis is in play on the final day. In Sects & Violets, Minions act in very noticeable ways. The Witch kills people when they nominate, and most players changed by the Pit-Hag will tell the group. If it gets to the final day and a Minion is still active, then you probably have a Vigormortis in play. If there are only 3 players left alive and you know that 2 Minions acted last night, you are definitely facing a Vigormortis, since there would be no good players left alive if both Minions were still alive.",
     "Watch out for the Bone Collector. They can make it seem like a Vigormortis is in play when there isn't.",
     "If you think that you know which players are dead Minions, use this information as the starting point to build upon. For example, the Clockmaker can tell you who the Demon might be if you know a dead Minion. The Artist can tell you where the Demon is in relation to the Minion, or confirm that your suspicions are correct. A Town Crier's information can tell you if you are correct or not, and if their information is at odds with yours, then that player may not be the Town Crier after all.",
     "If a Vigormortis is in play, you can safely assume that when just 3 players are alive, 2 of them are good. This is a fantastic thing to know, because you know that all their information cannot be incorrect. There is no Vortox or No Dashii to muddy the waters, and only one of the three player's information is false. You have two separate assumptions to work from—either that all players are telling the truth (possible), or 2 players are telling the truth and one player is lying (probable). Examine the statements of each of the three players and see where they conflict. You may end up with a situation where \"If A is true, then B must be true. If B is true, then C must be true. C is false, therefore A is false.\" You may not be able to confirm who is the Demon by this method, but starting from the assumption that either 2 or 3 players are telling the truth, you may be able to confirm beyond doubt that a particular player of that trio is good. And confirming that good players are good, is just as helpful as confirming that evil players are evil.",
     "If it seems that one player is getting false information, but the majority of players are not, you probably have either a Vigormortis or a No Dashii in play. Either way, start executing the players closest to trustworthy Townsfolk with false information—you'll either be killing a No Dashii, or you'll learn that a Vigormortis is in play.",
     "When a Townsfolk suddenly starts getting false information, it is usually due to them being poisoned by a Vigormortis or a Sweetheart. The Vortox and the No Dashii tend to give false information from the beginning of the game. If you can identify that a Townsfolk that was getting true information is now getting false information, then you also know that the player that died the night that happened is a Minion. Knowing who a Minion player is can be very useful, particularly when combined with the information that the Clockmaker, Town Crier, Dreamer, Seamstress or Juggler gets."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Mastermind A Mastermind that has their ability keeps it if the Vigormortis dies."
    ]
   }
  ]
 },
 "vortox": {
  "revision": 3746,
  "flavour": "\"Black is white. Right is wrong. Left is right. Up is long. Down is sight. Short is blind. Follow me. Answers find.\"",
  "ability": "\"Each night*, choose a player: they die. Townsfolk abilities yield false info. Each day, if no-one is executed, evil wins.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Vortox makes all information false.",
     "Anytime a Townsfolk player gets information from their ability, they get false information. Even if they are drunk or poisoned, it must be false.",
     "The Vortox does not affect information gained by other means, such as when the Storyteller explains the rules, or when a player's character or alignment changes.",
     "When night falls, if nobody was executed today, evil wins. Exiling a Traveller does not count."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While the Vortox is alive, you must give false information whenever a Townsfolk ability prompts you to give information.",
     "Each night except the first, wake the Vortox. They point at any player. That player dies—mark them with the DEAD reminder. Put the Vortox to sleep.",
     "Each dusk, if no player was executed today, the game ends and the evil team wins."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Vortox kills the Sage. The Sage learns two players, both of which are not Demons.",
     "Nobody voted or nominated today, but the Mutant is executed. That night, both the Flowergirl and the Town Crier learn a \"yes\".",
     "During the day, the Savant learns two pieces of information. Both are false. That night, the Dreamer chooses a player who is the Savant, and learns that this player is either the Philosopher or the No Dashii.",
     "The Pit-Hag turns the Juggler into the Witch. The Juggler learns that they are now the good Witch, because this information comes from the Pit-Hag's ability, not a Townsfolk's ability.",
     "Today, a player died from the Witch, two Travellers were exiled, five nominations happened, but nobody was executed. Evil wins."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "As a Demon, you have two significant strengths—forcing the good team to execute (or else!), and forcing all Townsfolk information to be false. This deadly combination makes you the scariest Demon on the list—even the potential of your presence will have your enemies shaking in their boots. Beware though—you are far from invulnerable, and if the good team know you're in play with any degree of certainty, then they can start to unravel the falsehoods caused by your ability and will have your evil team packing in no time!",
     "Give true information to mask the existence of your Vortox ability. A lot of information in Sects & Violets is binary, and it can be hard to reliably confirm your existence unless the good team is willing to expend some very powerful abilities (such as the Artist or the Juggler). This means it can be hard to confirm as true OR false right away. Mixing in true/provable information as part of your bluff will help you look trustworthy and confuse the good team about whether a Vortox is in play.",
     "If the good team has already cottoned on to the idea of a Vortox, don't despair—simply tailor your bluff to give obviously false info instead, allowing you to blend into the confused good players who are also getting false information! People will be more inclined to trust you if you are also being 'harmed' by the Vortox power.",
     "It's extremely difficult to pull off, but you might be able to convince the group there's no Vortox, and get them not to execute a player to prove it. This will usually require a very powerful bluff like the Artist or the Dreamer, who can detect the false information forced upon them more reliably than other abilities. Only push for this if you really think the good team will buy it—most groups will be wary about giving up an execution, especially if any information seems confusing or unreliable. With that said, it is extremely satisfying to pull off a win that way!",
     "Get a read of the group before coming out with your bluff—you may change strategy based on their behavior. Jumping in with a strong bluff that has true information may backfire on you if the group comes to find out you're in play and starts seeking out anyone who doesn't fit that narrative!",
     "Signal to your Minions which Demon you are—they may also be bluffing as information gathering characters, and knowing that your ability is affecting the town is important, since they may want to adjust their bluffs to account for that."
    ]
   },
   {
    "heading": "Fighting the Vortox",
    "items": [
     "Don't panic! The Vortox looks scary on paper, but as long as the good team is smart, the Vortox will probably provide a less steep challenge than the other Demons on the character sheet. Even if you get completely confused, once just three players are left alive, you have a 1 in 3 chance of killing the Demon. So, it's not as terrifying as it sounds.",
     "As a team, you can identify if a Vortox is in play by sharing information. The more good players come out with their information, the more quickly it will become apparent that a Vortox is play, since the information is not adding up. One or two pieces of strange information can easily be due to a No Dashii, a Sweetheart, or an evil player spreading lies, but 5 or 6 pieces of information that don't match usually indicates a Vortox. Once you figure out that a Vortox is in play, even if you have no idea which player it is, you have the advantage.",
     "If you figure out that the Vortox is in play, ALL information is reliably false. This may sound awful, but is actually incredibly helpful! With a Vortox in play, information cannot possibly be true. This means that the Sweetheart or Philosopher, if they make you drunk, can not give true information. Knowing that all information is false 100% of the time means that you can simply take the reverse of that information as gospel. For example, if you don't know what Demon is in play, and the Flowergirl says the Demon did not vote, the Town Crier says a Minion did not nominate, and the Seamstress says that the Flowergirl and the Town Crier are different alignments, there can be a lot of confusion about what that information all means. But, if you know a Vortox is in play, that Flowergirl knows that the Demon DID vote, the Town Crier knows that a Minion DID nominate, and the Seamstress knows that both the Flowergirl and the Town Crier are the same alignment. Having certainty about your information (even if you have to continually reverse it from false to true), is enormously helpful.",
     "The game ends if there is no execution. Don't skip the execution unless you're REALLY sure there's no Vortox in play. (The reason the Vortox has this incredible ability is to prevent the good team from deliberately not nominating on the first day, to have characters like the Oracle, Flowergirl, Town Crier get false information, thus determining the existence of a Vortox). The good team should be nominating and executing every single day... just in case. Obviously, killing evil players is better, but even killing good players is better than losing the game.",
     "If any player is giving true information in a Vortox game... kill them. They are lying. And lying means only one thing... they are evil. Or they are the Snake Charmer, Sage, or Mutant and hiding their identity for some other reason. But probably, they are evil.",
     "Some characters are better at sensing Vortox than others. Since the Vortox forces all information to be false, you can try to create situations where your information is expected to have a certain outcome, and see if you get that outcome. Some examples include the Artist (who asks a yes/no question), Juggler (who can simply juggle themselves), Dreamer (who can pick someone they trust and see if the information matches up), Flowergirl (get everyone in town to vote—if you get that the Demon didn't vote, you know your information is wrong), Town Crier (be the only one to nominate in a day—if you are told a Minion nominated...) or Seamstress (pick two players you are confident you know the alignments on and compare—especially effective with an Evil Twin in play!).",
     "Be wary of the No Dashii, Philosopher and Sweetheart—thanks to their abilities causing poisoning or drunkenness, some people will get bad information. If you think you're getting bad information, try to find out if it's afflicting the entire town or just you.",
     "Not all characters that receive information can be affected by the Vortox. The Snake Charmer, for example, learns who isn't the Demon as a side-effect of their technically non-information-gathering role. Thanks to that, their information can be considered \"true\" in a Vortox game."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Banshee If the Vortox kills the Banshee, all players learn that the Banshee has died."
    ]
   }
  ]
 },
 "fanggu": {
  "revision": 3741,
  "flavour": "\"Your walls and your weapons are but smoke in dreams.\"",
  "ability": "\"Each night*, choose a player: they die. The 1st Outsider this kills becomes an evil Fang Gu & you die instead. [+1 Outsider]\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Fang Gu possesses Outsiders.",
     "The first time a Fang Gu attacks and kills an Outsider, the Fang Gu dies, and the Outsider becomes a Fang Gu and turns evil.",
     "This can only happen once per game. If the new Fang Gu attacks an Outsider, the Outsider dies as normal.",
     "The new Fang Gu counts as the Demon, and good wins if they die. They do not learn which players are Minions.",
     "There is an extra Outsider in play.",
     "If the Fang Gu attacks an Outsider but that Outsider does not die, that Outsider does not become an evil Fang Gu and the Fang Gu does not die."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "While setting up the game, before putting character tokens in the bag, add one extra Outsider character token and remove one Townsfolk character token.",
     "Each night except the first, wake the Fang Gu. They point at any player. Put the Fang Gu to sleep.",
     "If the chosen player is not an Outsider, that player dies—mark them with the DEAD reminder.",
     "If the chosen player is an Outsider and the ONCE reminder is in the center of the Grimoire, that player dies—mark them with the DEAD reminder.",
     "If the chosen player is an Outsider and the ONCE reminder is not in the centre of the Grimoire, the Fang Gu dies—mark them with the DEAD reminder. Wake the chosen Outsider. Show them the YOU ARE info token, then the Fang Gu token, then the YOU ARE info token, then a thumbs-down. Change their character to a Fang Gu—swap their character token with the spare Fang Gu token. They become evil. Put the new Fang Gu to sleep. Put the ONCE reminder in the center of the Grimoire. (Unlike \"Once per game\" abilities, this reminder stays there for the rest of the game. Don't remove it, even if the Fang Gu dies or changes character.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Fang Gu attacks the Artist, who dies. The next night, the Fang Gu attacks the Sweetheart, who becomes the Fang Gu while the old Fang Gu dies. The Sweetheart does not make a player drunk, because they did not die. The next night, the new Fang Gu attacks the Klutz, who dies.",
     "The Fang Gu attacks the dead Klutz. Because the Klutz is dead, they cannot die again, so the Fang Gu does not die instead. The Klutz remains good and no deaths occur tonight."
    ]
   },
   {
    "heading": "Tips & Tricks",
    "items": [
     "Thanks to your body-hopping ability, you have a vested interest in figuring out who is an Outsider. Having this information early on is important, as your main option to escape trouble and grow your strength is to pass the Demon ability on—timing this correctly can be the difference between a triumphant town and a dastardly evil victory.",
     "When the heat is on and you suspect you might be heading to the chopping block soon, deliberately target an Outsider to die instead, ensuring the Demon lives on (and hoping goes back into hiding among the good players). Even if the good team suspects that you've done this, they won't be able to stop it happening!",
     "Jump to an Outsider to expand your empire! The more evil players you have, the more votes you have on your side. This can be risky since you are potentially exposing the Demon when you move them around—characters like the Oracle and the Dreamer will be able to catch on to these sorts of shenanigans if you don't time your Demon jump carefully. Ultimately though, the extra voting power is invaluable.",
     "If you have managed to carve out a solid bluff and are well trusted by the good team, don't kill an Outsider. Their bluff is unlikely to be as strong as yours since you know for certain characters that are not in play, so passing the Demonhood on at that point is just making the evil team vulnerable.",
     "Keep your Minions in the loop! Your Minions (in particular the Witch, Cerenovus and Pit-Hag) are very destructive, and if they aren't aware of who their Demon is, the game could have an abrupt and unsatisfying end. Try to let them know ahead of time if you intend to jump bodies/who you are targeting in general—that way even if you hit a hidden Outsider unexpectedly, they won't wake up cursed, mad or transformed on top of being newly evil.",
     "Because you can factor in dying to part of your plans at some point, consider taking advantage of some of the bolder bluffs that Sects & Violets has to offer. Die, then claim to be the Sage and point out two people who are not the new Demon! Claim to be the Sweetheart and get everyone doubting their information... or claim to be the Klutz and exonerate one of your evil players with your 'choice'. Other bluffs will also work great for the Fang Gu, but if you have to die anyway, why not?",
     "If you become the new Fang Gu... don't panic! Your first point of order should be figuring out who the evil team is—start with the recently dead Fang Gu, and then go on to get the Minions. After that, it's evil business as usual—kill, avoid detection, and win for your new team!"
    ]
   },
   {
    "heading": "Fighting the Fang Gu",
    "items": [
     "Learning that a Fang Gu is in play is the first step to beating it. The first, and biggest clue, is that the number of Outsiders that have revealed themselves is more than usual. This could be the result of evil players claiming to be Outsiders, or it could be due to the Fang Gu.",
     "Certain characters can directly detect the Fang Gu. The Oracle detects a new dead player whenever the Fang Gu becomes a new player. The Flowergirl can detect when the Demon votes, and if that Demon dies at night, you probably have a Fang Gu in play. The Dreamer, Artist and sometimes the Savant can get information that a Fang Gu is in play, without knowing specifically who it is. If the Mathematician is consistently learning that no players are getting false information, then that means a Vortox and a No Dashii are absent from the game, and a Fang Gu is alive and well.",
     "Execute the Outsiders if you suspect that a Fang Gu is in play. It is unusual for an entire game to pass without a Fang Gu swapping characters with an Outsider, so the Outsiders are particularly suspicious. You are probably best to kill the Outsiders later in the game, rather than earlier, because it is more likely that the Demon has swapped bodies by this point.",
     "If a player dies at night, pay attention to who they talk to. Dead Fang Gus will usually want to talk to their Minions to tell them who the new Demon is.",
     "If you are an Outsider, don't reveal who you are until you are sure that a Fang Gu is not in play. If a Fang Gu is in play, it is likely that you will turn evil at some point during the game, and become the Demon. If you have told the good team that you are an Outsider, they may believe that you are evil, and kill you."
    ]
   },
   {
    "heading": "Related Jinxes",
    "items": [
     "Scarlet Woman If there would be two Demons, one of which was the Scarlet Woman, the Scarlet Woman remains the Scarlet Woman."
    ]
   }
  ]
 },
 "thief": {
  "revision": 3739,
  "flavour": "\"I ain't done nuffink. I weren't even in dat alley last night! It weren't me what stole Mayor Bruno's briefcase wiv all dem fancy dockoments innit. Besides, it was too 'eavy to carry far.\"",
  "ability": "\"Each night, choose a player (not yourself): their vote counts negatively tomorrow.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Thief steals votes from a player, making their vote count negatively.",
     "When a player chosen by the Thief votes, the vote tally goes down by one instead of up by one. This happens every time that player votes that day.",
     "The player with the negative vote changes back to having a positive vote immediately if the Thief dies, including if the Thief is exiled, because the Thief loses their ability.",
     "Exiles are never affected by abilities, so the player with the negative vote can support exiles unaffected by the Thief's ability.",
     "Since the Storyteller counts the number of votes out loud as they move their hand around the circle, all players will know which player the Thief chose."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Thief. They point at any player. Mark the chosen player with the Thief's NEGATIVE VOTE reminder. Put the Thief to sleep.",
     "Each time you tally the vote of a player marked NEGATIVE VOTE, count it as subtracting one vote instead of adding one vote. (Count this out loud, as normal.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Thief chooses Marianna. The next day, while tallying the first vote, the Storyteller counts \"1... 2... 3... 2... 3... 4... 5.” The nominated player now has five votes for their execution, and the nomination process continues.",
     "The Thief chooses Abdallah. Abdallah votes for an execution, so the tally of votes is four, instead of the tally of six if Abdallah was not affected by the Thief. Since ten players are alive, the nominee is not executed today. Later that day, the players are considering whether to exile the Gunslinger. Abdallah raises his hand to support the exile, which counts positive.",
     "The Thief chooses Marianna. The Bureaucrat also chooses Marianna. The next day, Marianna's vote counts as negative three votes."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "Use your ability to undermine players who you believe are evil! Secretly pick a player you suspect at night, and do not let them know tomorrow that their vote is now negative. When this player votes, they'll be voting with the expectation that they'll be counting towards the vote, when in fact they'll be undermining whatever cause they're working for. This is especially potent later in the game, when the evil team will be more aggressively voting to get good players killed and defend their own.",
     "Weaponize your negativity—pick a player you believe to be good, and tell them about it! While this does mean one less good vote on the table, this player now has the very powerful ability to vote against a nomination. If you both believe the evil team is making a push, you can immediately counter them by throwing this unexpected negative vote into the mix.",
     "Swap up who you are picking, especially if you're trying to pick evil players. Once a player knows their vote counts negatively, they can use it to their advantage. To avoid this, change who you pick each night, moving the negative vote around and keeping players guessing where the negative vote is hiding now. Keeping up this strategy can be beneficial even if you are primarily picking good players, since the evil team could kill a repeat player to stop them abusing your ability. Additionally, you will gain interesting information about every player you pick, so selecting as many unknowns as you can and trying to read their reaction can be very helpful!",
     "Double and triple bluff who you picked publicly. Players who believe their vote counts negatively will react differently to players who think their vote is normal. With the power of words alone, you can be able to convince an evil player not to vote at a critical juncture, believing that they'll hurt their team if they do. Meanwhile, the vote is actually with a good player you trust. Combining this with a switching strategy will prevent anyone weaponizing your ability unless you actually want them to.",
     "Remember that you can pick dead players if you want to. This is particularly useful on the final day, since that is when most dead players will be using their single vote. If a dead player asks you to pick them before the final day, this may be a useful option too. A dead Virgin that you know is good and will use a single negative vote wisely, is often a better choice than a living player that intends to use their negative vote willy-nilly.",
     "Keep quiet about who you pick so nobody knows what to expect! This will often mean that players you want to execute, don't get executed, which is an unfortunate downside. However, when each player first votes each day, you can observe their reaction and body language. If they seem pleased that a vote was negative, they are more likely to be an evil player, since they now have the power to prevent the Demon from being executed today.",
     "If a Bureaucrat is in play, and you think that they are good, coordinate with them and both choose the same player, giving a whopping 3 negative votes to a player of your choice. Even if you think the Bureaucrat might be evil, you may be able to convince them to play along with the triple-negative vote strategy, for fear of being exiled if they don't."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Pick good players who are figuring out who is good and who is evil, but don't tell them that you have stolen their vote. They will vote for executions that they want to pass, and this will often mean that they are voting for good players. Avoid choosing good players that are completely clueless as to who is evil, as their negative vote may have the opposite effect to what you want. In the situation where a good player has a negative vote, you may want to nominate suspicious-looking evil players earlier rather than later each day, because the good player with the negative vote will realize afterwards that they can deliberately make an execution fail.",
     "Lie about who you chose. This will cause confusion and trick the good players into making executions fail when they don't want them to. If a player believes that they have a negative vote, they will vote when they want an execution to fail, but accidentally increase its chances of succeeding instead.",
     "Pick evil players, and tell them that you have picked them. Evil players know exactly who is good and who is evil, so will always use their negative vote effectively. You may need to swap between evil players—choosing the Demon one night, then choosing a Minion the next night.",
     "On the final day, you definitely want to choose an evil player, and have them know that you have chosen them. Even if the good team exiles you after the fact, having a negative vote on the Demon is incredibly helpful. It may even win you the game!"
    ]
   }
  ]
 },
 "bureaucrat": {
  "revision": 3736,
  "flavour": "\"Sign here, please. And here. And here. Aaaaaaaaand here. This should all be sorted and tallied by the end of the day, assuming everyone's signature is legible. We haven't had a mix-up in the paperwork for ages. Yesterday noon, if memory serves...\"",
  "ability": "\"Each night, choose a player (not yourself): their vote counts as 3 votes tomorrow.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Bureaucrat gives extra votes to a player of their choice.",
     "When a player chosen by the Bureaucrat votes, that vote counts as three votes. This happens every time that player votes that day.",
     "The player with the triple vote loses it immediately if the Bureaucrat dies, including if the Bureaucrat is exiled, because the Bureaucrat loses their ability.",
     "Exiles are never affected by abilities, so the player with the triple vote can only support exiles once, not three times.",
     "Since the Storyteller counts the number of votes out loud as they move their hand around the circle, all players will know which player the Bureaucrat chose."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Bureaucrat. They point at any player. Mark the chosen player with the Bureaucrat's 3 VOTES reminder. Put the Bureaucrat to sleep.",
     "Each time you tally the vote of a player marked 3 VOTES, count it as three votes instead of one. (Count this out loud, as normal.)"
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Bureaucrat chooses Evin. The next day, when the first vote is being tallied, the Storyteller counts \"1... 2... 3... 4-5-6... 7.\" The nominated player now has seven votes for their execution, and the nomination process continues.",
     "The Bureaucrat chooses Alex. The next day, Alex has a triple vote, which he uses during four nominations.",
     "The Bureaucrat chooses Doug, who is dead. The next day, Doug uses his vote token to vote, and his vote counts as triple."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "When picking who to give your extra votes to, prioritize living players. Dead players get a single vote for the rest of the game, and will be reluctant to spend it before a critical moment, even with your ability giving them an extra punch. (Similarly, be wary of characters like the Butler, who can have their voting restricted because of their ability.)",
     "Find a good player you trust or who has been confirmed in some way, and pair up with them. Characters like a Virgin who has caused an execution or anyone confirmed by a Washerwoman are great options of trustworthy players you can work with. This also has the benefit of making you look good, as you are publicly aligning yourself with a good player.",
     "Watch how people vote, especially the people you choose. Depending on who is on the chopping block, players will change their vote—it's very unlikely that a Minion would vote for their Demon knowing they have 3 votes, for example. If a player doesn't take advantage of your power at a critical moment (or worse, does), then they are telling you a lot about their priorities and who they are aligned with.",
     "Ask the town to help you choose who the person that receives your extra votes should be! If you don't have any strong leads on a reliable good player to trust, crowd-sourcing a solution will not only help the town trust you, but uncover good potential options for you to pick.",
     "Communicate with the town about who you have picked—not only does keeping an open and honest policy help the town believe that you have a good alignment, but it helps the group when coordinating information and votes to get someone killed.",
     "Deliberately lie about who you picked so that you can observe the behavior of the player you 'picked'. While secretly giving your votes to a trustworthy player, pick someone who you want more of a read on, and see how they behave when they think they have extra voting power.",
     "You are especially deadly on the final night—your ability means that one person can single-handedly kick off an execution. If you choose an evil player, good will have to work extra hard to make up the difference. Consider asking to be exiled before nominations begin—a good player may lose out on the extra kick you have to offer, but at least you know for sure your ability isn't going to cause more harm than good.",
     "The Thief is your counterpart among Travellers, causing votes to count negatively... but if you both choose the same player, your abilities combine to give someone -3 votes! If you both trust the Thief and have a strong lead on an evil player, this can be a devastating way to undermine the evil team, cancelling out three evil votes!"
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Don't choose evil players ALL the time—that will look too suspicious. If you just choose the Demon over and over again, the good team has reason to believe that you are evil, as good Bureaucrats tend to change their minds more often. Choose evil players MOST, but not all, of the time. This way, evil players will be getting the majority of the triple votes, but you look more trustworthy to the good team, allowing you to survive longer.",
     "Another strategy is to choose good players until the perfect moment arises. This works best if the players you choose for the first half of the game are not only good, but believed to be good by the group. Choosing good players this way builds up a lot of trust in you, trust that you can betray at the last minute, by giving an evil player triple votes on the last day, or even at a similarly crucial point late in the game.",
     "Choose an evil player on the final day. Although it might be tempting to choose a good player on the final day, so that you look more trustworthy, a good player having triple voting power is a huge danger to your team and far outweighs any benefits gained due to your angelic appearance. On the contrary, an evil player getting triple votes on the final day can win the game.",
     "Choose dead evil players, if you can justify your reason for doing so. The dead are generally more trustworthy than the living, so giving a dead Minion triple votes not only helps your image, but gets that brutal extra two votes for the evil teams' desired nominee. A dead evil player with triple votes is really maximizing their offensive potential, as long as they actually are believed to be good."
    ]
   }
  ]
 },
 "barista": {
  "revision": 3703,
  "flavour": "\"A cup of coffee with no cream, Monsieur? I'm terribly sorry, but we're fresh out of cream—how about with no milk?\"",
  "ability": "\"Each night, until dusk, 1) a player becomes sober, healthy & gets true info, or 2) their ability works twice. They learn which.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Barista either makes people sober and healthy, or allows them to act twice as much.",
     "The Storyteller chooses which player the Barista affects each night, and which one of the two Barista abilities is in effect. The Barista does not know who or what the Storyteller chooses, but the affected player does.",
     "If the affected player is acting twice, then they do so at the normal time. If they would normally wake at night, they act, go to sleep, then wake to act again. If they have already used a \"once per game\" ability, they may use that ability again. If they have a \"once per game\" ability but have not used it yet, they may use it twice before dusk.",
     "If the Barista makes a player sober and healthy, their drunkenness and poisoning, if any, is removed, and they may not become drunk or poisoned until dusk. This player must get true information, even if a Vortox is in play."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, remove previous reminders then put the Barista's SOBER AND HEALTHY reminder or their ACTS TWICE reminder by any character token. Wake that character's player and show them the THIS CHARACTER SELECTED YOU info token, the Barista token, then one finger (to show they are sober and healthy) or two fingers (to show they act twice). Put that player to sleep.",
     "A player marked SOBER AND HEALTHY is sober and healthy (even if they're also marked DRUNK or POISONED) and always gets true information (even if an ability would make them drunk or poisoned).",
     "A player marked ACTS TWICE acts twice at the appropriate time. (If the ability is optional, they may use it twice. If it is mandatory, they must use it twice.) Use the Barista's ? reminders if needed, to substitute for the character's own reminders.",
     "Some characters are better off knowing they are sober and healthy, as they gain no benefit from acting twice, such as the Flowergirl, Town Crier, or Oracle.",
     "The Barista ensures players get true information even if an ability causes false information, such as a Fortune Teller, Spy, or Recluse."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Barista makes the Sage sober and healthy.",
     "The Klutz acts twice. They die and must choose two players. If either is evil, evil wins. The next night, the Barista makes the Witch act twice. Two players are cursed."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "The Barista's ability is a passive ability—it affects the other characters in the game no matter what you do. Sit back and enjoy yourself. Spend your time listening to the other players and figuring out who is who, instead of worrying about maximising your ability.",
     "The Storyteller will help the good team more than the evil team, even though occasionally they may select an evil player to benefit from your ability. The Storyteller will choose roughly 2 good players for every evil player—you are a good player after all, and deserve to benefit from your ability. When this happens, other good players may decide that it is better if you are exiled. You'll need to convince them to keep you alive. The longer you are alive, the more your ability will help the good team. Remind them that even if 2 players died last night, that just means that your ability will probably help the good team tonight.",
     "Having a good player act twice can be very helpful, if that player is a character such as the Artist, Seamstress, or Clockmaker. However, don't underestimate the power of a player knowing that they are sober, healthy, and getting true information. This means that even a player sitting next to a No Dashii is getting true information. It even means that in a game with Vortox, this player will get true information. Encourage this player to speak up, because whatever they have to say will carry much more weight than the words of a player who might be drunk or poisoned."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "The Barista's ability is a passive ability—it affects the other characters in the game no matter what you do. Sit back and enjoy yourself. Or at least, pretend to. You'll have a harder time staying alive than a good Barista, but you can do it!",
     "The Storyteller will use your ability to help the evil team more than the good team. You are an evil player and deserve to reap the benefits of your ability. However, the Storyteller will sometimes help the good team by allowing a good player to act twice, or letting them know that they are sober and healthy. This is actually helpful to you—because if the Storyteller only used your ability on evil players, the good team would quickly learn that you were evil, and exile you. Live as long as you can, by convincing the group that you are good. The longer you live, the more times the Storyteller will make an evil player act twice.",
     "If evil players are selected to benefit from your Barista power, they will usually act twice. The good team may not realize this though, since the Witch, Cerenovus and Pit-Hag effects may not be obvious. Be on the lookout for multiple Witch targets and see if you can convince 2 cursed players to die by nominating. Also, question any players who seem like they may be mad due to the Cerenovus—a little pressure may make them crack, and be executed as a result.",
     "If evil players are selected to benefit from your Barista power, encourage them to claim to have learnt they are sober, healthy & getting true info. In Sects & Violets, all information should be treated as suspect... but you are the character that brings certainty. An evil player giving false information under the cover of claiming to know they are sober & healthy can swing a game to team evil."
    ]
   }
  ]
 },
 "harlot": {
  "revision": 3700,
  "flavour": "\"Enchanté, sailor. You look like you need someone to really listen to your troubles. I'm a good listener. Very, very good.\"",
  "ability": "\"Each night*, choose a living player: if they agree, you learn their character, but you both might die.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Harlot learns the character of whoever agrees to reveal it, but at great risk to them both.",
     "Each night, the Harlot chooses a player. That player has a decision to make: do they reveal their character to the Harlot? If they do, the Storyteller may decide that both this player and the Harlot die tonight.",
     "The Harlot only learns the character of the chosen player, not that player's alignment.",
     "The Harlot may discuss during the day which character they would like to pick at night, and other players may offer to be picked, but they may go back on their word and choose differently when night comes."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night, wake the Harlot. The Harlot points at any player. Put the Harlot to sleep. Wake the chosen player, show them the THIS CHARACTER SELECTED YOU info token, then the Harlot token. That player either nods their head yes or shakes their head no. Put that player to sleep.",
     "If they shook their head no, then nothing happens. Continue with the night phase.",
     "If they nodded their head yes, wake the Harlot and show them the chosen player's character token. Put the Harlot to sleep. You may decide that both players die—mark them with DEAD reminders.",
     "When choosing whether to kill players, do what you feel is the most interesting and balanced. If the Demon reveals to the Harlot, you should not end the game by killing them."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The good Harlot wakes and chooses the Philosopher, who chooses to reveal. The next night, the Harlot chooses the No Dashii, who chooses not to reveal. The next night, the Harlot chooses the Mutant, who chooses to reveal. The Storyteller decides that the Harlot and Mutant die tonight.",
     "The evil Harlot chooses the Sage, who reveals. The next day, the Harlot says the Sage is actually the Witch."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "Early in the game, learn as many players' characters as possible. If you can learn a player's character each night for 2 or 3 nights, this information might be enough for the good team to win the game. Even if you and another player die in the process, you can still talk, and your information is just as valid and helpful. Early in the game, an extra good player dying is hardly much of a sacrifice for the incredible knowledge you gain.",
     "Late in the game, if you are still alive, be much more frugal and cautious with who you choose to encounter each night. At this stage, a good player dying may end the game, or put the good team in a very precarious position. Listen to the players talk, and decide which characters are expendable, and which players are not.",
     "In Blood On The Clocktower, information trumps death. The Harlot is no exception. The information that you gain is well worth dying for, and well worth another player dying for too. Communicate this fact to the group on day 1. Communicate this fact to the group on day 2. Communicate this fact every day until players agree to meet you at night time. The best case scenario is that you learn their character, and you both live—which is fantastic. The worst case scenario is that you learn their character, and you both die—which is still pretty good.",
     "Choose players unexpectedly. Don't tell them beforehand that you plan to choose them. Evil players will usually say \"no\" immediately, whilst good players are more likely to hesitate longer, since they have a more difficult decision to make. If the Storyteller wakes you after a longer than normal time, you may have found a good player. This dynamic may not be true for your group. Use your best judgement.",
     "Talk to players during the day to arrange a tryst, so that they are not surprised by you selecting them come dusk. Talk to as many players as possible each day, and find the ones who are keen to meet you tonight. This way, you can be sure to use your ability as much as possible, and learn as much information as possible. There is no point wasting your ability on people who refuse to let you learn their character.",
     "Be suspicious of people who refuse to meet you at night. They may be a good character that wants to stay alive as long as possible, such as a Flowergirl or a Savant, they might be evil, or they might be lying to you for other reasons.",
     "Be prepared for evil players to reveal their character to you, even if they know that you are good. It is rare, but it does happen. Some evil players that you choose at night will reveal that they are evil because they are afraid that you will think that they are evil anyway if they don't. They may think that they have a much better chance convincing the group that they are good, but you are evil, once you tell the group what you learnt. Be prepared to go one-on-one with such a player—either they will get executed, you will get exiled, or more likely both.",
     "Tell the truth about good players you learn. This builds trust with them, and increases the likelihood that other good players will agree to meet you at night so they can reveal their character to you too.",
     "Lie about good players you learn. The good player will think that you are evil, but there is a chance that evil players will think that you are evil too. Some games have been won by a crafty good Traveller who looks as evil as sin and starts a private conversation with a suspected evil player by saying \"The Demon wants you to exile me\", or \"I'm going to choose a Minion tonight, and make them look good\", and then judging the reactions of the Minion or Demon player. This strategy is risky, as you'll probably never be able to convince the good team that you are actually good unless evil takes the bait and takes you into their fold.",
     "Lie about the characters of the good players you learn to the group, but plot in secret with the players whose characters you know. For example, if you learn that a certain player is the Sweetheart, you can tell them privately that you know who they are (they will believe you if they have not told anyone else they were the Sweetheart), but you both tell the group that they are the Clockmaker. The Demon will not want to kill the Clockmaker but will want to kill the Sweetheart, and you've just saved their life.",
     "Tell the truth about evil players you learn. You know they are evil. Get them executed. If you learn that a player is a particular Demon, that is huge information for the group to use. If you learn that a particular Minion is in play, this can forewarn the group that a Pit-Hag, Witch or Cerenovus is working behind the scenes, and that the good team should be aware of it.",
     "Lie about evil players you learn. This builds trust with both the evil team and the good team. The evil team may think that you are evil... and reveal information that they shouldn't. The good team will probably think that you are good... and keep you alive. After you've learnt another player or two's character, you can reveal that the first player you learn was actually evil."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Early in the game, choose the Demon, so that you can convince them you are their alignment. You can let them know that you are both on the same side without needing to have private conversations. You learn their character when they reveal it to you. They learn your alignment when you reveal that they are good the following day. A wink, or a surreptitious look before the night phase begins, can help the Demon player know that you know who they are, and that you want them to reveal to you. The Storyteller will not kill the Demon player due to the Harlot ability—you are both safe.",
     "In the later game, act like you really don't want players to meet you at night. That's what a good Harlot would do. But if you can actually cause a death at night on the final night or two of the game, the evil team could be going into the final day with decent voting power. Even if you kill a Minion late in the game, it is worth it. Killing a Minion or two to make the final day approach faster means that there are fewer days available for the good team to execute the Demon.",
     "Information trumps death. Communicate this, just as if you were a good player. The more information the good team has, the more likely they can execute the Demon, even if there are fewer players alive. Do whatever you can, day after day, to convince players to gain information by meeting you... by convincing them that the information gained is worth it. That would actually be the truth... if you were good. Of course, the good team will only be getting the information that you choose to give them, but they don't know that.",
     "Talk to players during the day to arrange a tryst. Each night, only select those players that actually want to reveal their character to you. This way, you learn as many characters as possible, and information is power.",
     "Talk to players during the day under the guise of finding willing players to select at night, but select those players that you think will not reveal their character to you. You can tell the group that they said they would reveal their character to you, but didn't. This makes them look very suspicious.",
     "Tell the truth about good players who share their character with you. This builds trust, and keeps you alive, but at the price that the group now believes that they are good too.",
     "Lie about good players who reveal to you. Say that they are a particular Minion—as long as you can be sure which Minion(s) are in play. You don't want to tell the group that you just found the Cerenovus in a 1 Minion game, and then have a player die by Witch curse. If you are feeling extra bold, tell the group that you just found the Demon. It will be your word against theirs, and you'll need a good argument as to why you think the Demon revealed to you, but the odds are good that you'll get that player killed as well as yourself—and that usually counts as worthwhile. Additionally, you may want to tell the group the real Demon type, or a fake Demon type to lead them astray.",
     "Tell the truth about evil players you learn. If you do this, you'll want to look as evil as possible yourself, so that the good team thinks that you are an evil Harlot that is trying to make good players look evil.",
     "Lie about evil players you learn. This is the standard procedure. Make evil players look good. Make good players look evil. Protect your friends and be vicious with your enemies.",
     "Form pacts with players that you learn. If you learn a particularly valuable good player's character, such as the Savant or the Sage, you can talk privately with them, let them know you know who they are, and agree to tell the group that they are a different character completely. Of course, you can also have private words with the Demon afterwards, and let them know who to kill or not to kill, respectively.",
     "Say that players revealed to you when they didn't. Choose a good player that you think you can out-argue. Choose them at night. If they do reveal to you, do whatever you want with that information. But if they don't reveal to you, tell the group that they did, and that they are an evil character."
    ]
   }
  ]
 },
 "butcher": {
  "revision": 3697,
  "flavour": "\"It tastes like chicken... More, please.\"",
  "ability": "\"Each day, after the 1st execution, you may nominate again.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Butcher allows a second execution to occur each day.",
     "After the first executed player has died, the Butcher may nominate a second player for execution. The Butcher may nominate a player that has already been nominated today, and the Butcher may make a nomination even if the Butcher already made a nomination earlier today.",
     "If a player is executed, even if they do not die, then the Butcher may use their ability. The players may choose to vote or not to vote, so there is no guarantee that this extra nomination will cause an execution—it still needs to get enough votes—but this second nomination does not need to exceed the vote tally of the previous nominations.",
     "If no execution occurs today, then the Butcher may not use their ability at all today."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each day, immediately after a player is executed, the Butcher may nominate a player for execution. (Remind them if needed.) To succeed, this nomination must tally votes of at least half the alive players, as normal, but does not have to exceed the votes of the execution that prompted the Butcher ability. If this second execution succeeds, it does not allow the Butcher to nominate a third player."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Witch is executed and dies. The Butcher then nominates the Sage, who gets enough votes to be executed. The Sage dies too.",
     "The Bone Collector is exiled, and then the Harlot is exiled. There are no executions today. The Butcher does not get to nominate again, because exiles are not executions.",
     "The Butcher nominates the Town Crier, but the Town Crier is not executed. The Mathematician gets more votes and is executed today. The game continues, and the Butcher nominates the Town Crier again. This time, enough hands are raised, and the Town Crier is executed."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "Only nominate players that you think you can execute. Executing 2 players per day is extremely helpful to the good team. Instead of 1 player dying during the day by the choice of the group and 1 player dying at night (by the choice of the Demon), there will be 2 players dying per day by the choice of the group for every player that dies at night by choice of the Demon. The increase in probability alone is enough to give the good team a significant advantage. If you nominate players that end up executed, you maintain this advantage. If you nominate players that end up slipping the noose (even if you think they are evil), then you lose this advantage—your ability might as well be non-existent.",
     "During the normal voting process, pay attention to which players get a lot of votes, but are not executed, and which players don't get many votes, but are not executed. Players that get an overwhelming number of votes are unlikely to be the Demon, since Minions rarely vote for the Demon in such dangerous circumstances. Players that don't get many votes are more likely to be the Demon, since the Minions are not voting for them. When it comes time for you to use your ability, choose wisely.",
     "If the group keeps failing to vote for the players that you nominate, or if the group is talking about exiling you, then you can make a deal with them—you will nominate who they want you to nominate. Staying alive is better than being dead, even if it means that you go with the group's guesses instead of your own. You can always change your mind at the last minute and actually nominate a different player than the group wants you to... but they may exile you if you miss the Demon.",
     "If there is an Evil Twin in the game, be much more frugal with your nominations. If the Demon and the Evil Twin are both still alive when just 3 players are alive, it is possible that evil has already won. You don't want to accidentally bring the game to an early end, and an early loss, due to too many frivolous executions. This is particularly true if a Witch or Cerenovus is in play and still alive.",
     "If the Witch curses you, this is great news! An evil Witch will definitely want to keep an evil Butcher alive, so that fact that the Witch cursed you instead of a much more valuable target basically confirms to the group that you are good. And, if you are good, the group knows that your choices for the extra nomination each day were made with the intention of killing the Demon. The group also knows that any other Travellers in play are much more likely to be evil, and should probably be exiled."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Nominate. Nominate. Nominate. Vote. Vote. Vote. If you can secure an extra successful execution each day, then an evil victory is basically certain. Evil Butchers are incredibly dangerous. If the group kills a good player each day, and you nominate and execute a good player, and the Demon kills at night, that means 3 good players are dying each 24 hours. The good team cannot sustain that level of loss for long. Even if the group kills a Minion each day, you nominate and execute a good player, and the Demon kills at night, that means that 2 good players and 1 evil player is dying every 24 hours—even this rate of loss is crippling to the good team.",
     "You know who the Demon is. Never nominate them using your ability. If even half the group votes, no other nominees can be nominated to exceed that tally, so there is no way to fix a foolish mistake.",
     "If you really, really think that the good team trusts the Demon player, nominate them using your ability. You need to be certain that even half the group won't vote for the Demon, and be prepared for the good team to think that you are evil—after all... why would a good Butcher nominate such a trusted player? However, looking like an evil player that just nominated a trusted good player can work wonders in cementing the Demon's reputation as good for the rest of the game. If you do this, do whatever you can to look as evil as possible. The more evil you look, the more good the Demon looks.",
     "Nominate Minions using your ability. Or don't. Whatever you think is best.",
     "If an Evil Twin, a Witch, or a Cerenovus are in play, coordinate with them to see if you can quickly get the number of living players to just 3—the Evil Twin, the good twin, and the Demon. At this point, evil has usually already won.",
     "If the Demon is a Fang Gu, watch out! The Demon may change players without you realizing it, and you may accidentally nominate and execute the Demon. Talk with the other evil players to find out which Demon is in play, and stay up to date on all evil gossip. Similarly, if a Snake Charmer becomes the Demon, you won't want to accidentally nominate your Demon, particularly late in the game."
    ]
   }
  ]
 },
 "gunslinger": {
  "revision": 3733,
  "flavour": "\"It's time someone took matters into their own hands. That someone... is me.\"",
  "ability": "\"Each day, after the 1st vote has been tallied, you may choose a player that voted: they die.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Gunslinger kills players who vote.",
     "Each day, after the first vote for execution has been tallied, the Gunslinger may publicly choose a player that just voted to die immediately. The Gunslinger does not have to kill a player—it is entirely up to them. Whether they use their ability or not, the Gunslinger cannot kill any further players that day.",
     "It is the Gunslinger's responsibility to speak up and let the Storyteller know that they wish to use their ability.",
     "Since exiles are not affected by character abilities in any way, the Gunslinger cannot use their ability to kill a player that supports an exile."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each day, immediately after the first vote for execution is tallied, the Gunslinger can declare that they wish to use their ability. If so, the Gunslinger points at any player who voted for this execution. The chosen player dies.",
     "If the Gunslinger is a new player, you may wish to remind them that they can use their ability.",
     "When the Gunslinger wants to use their ability, you may need to ask all players who voted to raise their hand again, so the Gunslinger doesn't accidentally choose a player that didn't vote."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Imp has been nominated. There are ten players alive, and five votes for the Imp, so the Imp is about to die. The Gunslinger chooses a voting player to die. That player dies but the day continues, with the Imp still about to die.",
     "The players exile the Scapegoat. Then, the Butler is nominated for execution and gets one vote. This is the first nomination for execution, since the Scapegoat's exile does not count. The Gunslinger chooses to kill the single voting player. Later that day, the Saint is nominated and six players vote. The Gunslinger cannot use their ability now because this is not the first vote for execution today.",
     "The Empath voted, and their vote counted negatively due to the Thief. The Gunslinger kills the Empath."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "Hot diggity, you're the Gunslinger! Enjoy it while you can!",
     "Deaths caused by your ability are not executions, and as such, they don't cause the day to end, and nor does the character you shot get seen by the Undertaker.",
     "You get the opportunity to kill a player each day. Make the most of it, and remember to let the Storyteller know that you wish to use your ability. Doing so every day practically doubles the good team's chance of killing the Demon. Normally, each day/night, 2 players die—one due to the Demon attack, and one due to the daily execution. If you use your ability each day, two thirds of all deaths are chosen by the good team. These are great odds.",
     "Pay attention to the vibe of the group. Sometimes, the good players will not want you to kill a player each day. If you go against their desires, they may exile you as soon as they can. Pay attention and get your fingers off the trigger if you want to stay alive.",
     "Pay attention to who isn't voting on the first nomination each day. Minions may be a bit laissez-faire, but Demon players quickly learn how dangerous it can be to vote when you are in play. Demons will usually not vote if they think there is even a small chance that you will shoot them. Use this information to your advantage! By executing those players that seem fearful of voting, you may luck upon the Demon. Or, you may startle the Demon into voting, which gives you a chance of killing them single-handedly.",
     "It's OK if a few innocent bystanders die. Don't be afraid to take out a supposed Undertaker or a suspicious looking Recluse. As long as you kill a Minion or two as well, it was probably worth it.",
     "You are the perfect way to deal with the Saint. They can't be executed? You don't execute!",
     "If you live until just 3 players are left alive, be very wary of who you kill. The Demon may try to psych you out and get you to kill a Minion (or a good player), which will reduce the player count to just 2 players... and evil wins. Beware.",
     "Ignore all of the above advice, and never use your ability. Sit. Wait. Watch. Be passive and silent and unassuming. Watch people's body language and listen to what arguments they are making. When you think that you know who the Demon is, say nothing, and wait until that player votes on the first nomination of the day—then BOOM. Either you've won the game and have one very surprised dead Demon, or you blew it and killed a nobody.",
     "If there are 3 or more other Travellers in the game, you know that 1 of them is probably evil. It may be worth taking out an evil Traveller before they can do too much harm."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Just like a good Gunslinger, it is best if you kill each day. After all, you have insider information on who you should be killing and who you shouldn't, so go nuts. The more destruction you cause, the quicker that the game will get to the final day, and the more evil players will be alive compared to good, which gives your team greater voting power. Just like a good Gunslinger though, listen to the group's opinion on what your actions should be, and don't go kill crazy unless they want you to.",
     "Obviously, shooting the Demon is a bad idea, unless you know you have a Scarlet Woman, or you're not playing Trouble Brewing and there's a Zombuul in the game. Luckily, you know who the Demon is, so that won't be a problem. But should you kill Minions? That depends. If Minions are looking suspicious, and you think that they may get executed soon anyway, putting a cap in that Minion's arse may be the best option. Each Minion that you kill reduces the living players by one—and that means that an evil victory is one step closer. Killing a Minion that has already used their ability, such as a Baron or a Spy, is probably more helpful than keeping them alive. Killing a Minion that still has trouble to cause, such as a Poisoner or Scarlet Woman is probably a mistake.",
     "Of course, if you want to avoid shooting Minions, you'll have to learn who they are—be sure to coordinate with your Demon!",
     "Encourage the Demon to vote. Since you'll not be killing them, they can vote freely. Tell the group that the players that are not voting are probably the Demon.",
     "You can play it safe, if you want to stay alive longer. Each day, kill the player that looks the most suspicious, regardless of what character they are claiming to be. This will ingratiate you with the good team, because it looks like you are trying to kill evil players. You can even ask the other players who they think you should kill. If the good players see you repeatedly killing the players that they want to kill, you'll live a long time.",
     "You can throw caution to the wind, and kill the most dangerous, powerful good player to remove their ability from the game. If a Fortune Teller keeps getting fantastic information, and is believed to be trustworthy by the good team, you can quickly and easily neutralize that threat. The downside is that the good team will quickly vote to exile you afterwards. But there are situations where it is worth it. Another example is if a Soldier is in the game, and the good players overwhelmingly believe them, then you may foresee a troublesome final day where the Soldier is one of three living players. To avoid this situation, sacrificing yourself to remove the Soldier would be well worth it.",
     "Use fear as a weapon. Nominate evil players, or bluff nominating evil players, and dare the good team to vote for it. You'll probably get exiled, but you can have some control over the execution for a day or two.",
     "If the good players are foolish enough to keep you alive until just 3 players are left alive (not including Travellers), you've basically won. As soon as the first vote happens, kill a non-Demon player and seize victory."
    ]
   }
  ]
 },
 "matron": {
  "revision": 3719,
  "flavour": "\"Miss Featherbottom, be quiet. Master Rutherford, a teacup needs just the four fingers, please. I know you are a father of nine, but age, or lack thereof as the case may be, is never an excuse for poor manners.\"",
  "ability": "\"Each day, you may choose up to 3 sets of 2 players to swap seats. Players may not leave their seats to talk in private.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Matron chooses where players sit.",
     "The Matron may swap two players' seating positions, up to three times per day. The new seating order is permanent, unless changed again by the Matron.",
     "The same player may be moved multiple times.",
     "Some players may find moving difficult due to a physical disability or impediment. In these cases, they are immune to the Matron's ability and can stay put.",
     "With the Matron in play, players may not talk privately except with their immediate neighbors while sitting down. Players may not leave their seat to whisper something to any player, and may not even talk about the game to each other when going to the bathroom, and so on. Players should self-police this.",
     "If the Matron swaps just one or two sets of players, they may not swap another set of players later that day."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Players who leave their seats cannot talk about the game to other players until they return.",
     "Each day, the Matron may choose two players and declare that they swap seating positions. Ask them to do so. Swap their character tokens and any reminders they have in the Grimoire. The Matron may do this up to three times, but all swaps happen one after the other."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The good Matron swaps the seating position of the player they think is the Demon, so that player is far away from the player they think is the Minion. They may not whisper to each other now.",
     "The evil Matron swaps their seat with another player so the Matron is sitting next to the Tea Lady. This way, the two of them can whisper to each other, and the Tea Lady's ability does not work."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "If you see players whispering and conspiring together, separate them. Since you prevent players from having private conversations unless they are sitting next to each other, when you see two players plotting together like they are evil, put them on opposite sides of the room so that they can't do that any more.",
     "Reseat players that you are suspicious of so that they neighbor you. This way, you can keep an eye (and an ear) on their activities. Minions and Demons will find it difficult to plot and scheme with their fellow players if you keep them under a close, watchful eye.",
     "Reseat players that you trust so that they neighbor you. You can find out who they are, find out what they know, share what you know, and then reseat them again to neighbor other players that you trust. This way, you can control the flow of private information in the game in such a way that the players that you trust are only talking to other players that you trust.",
     "Don't reseat any players to be next to you. This is one of the more common tricks for an evil Matron in order to learn info from the Demon/Minions as to what they should be doing. So if you make sure all of your swaps are elsewhere in the circle, you look more likely to be good.",
     "Pay particular attention to where position-dependent characters are seated, and adjust the order of players accordingly. For example, a Tea Lady can be repositioned between two good players (if you don't think the Demon knows who they are) so that their neighbors survive, or between players you suspect of being evil (if you plan to execute one of these players to test your theory). Seating a Lunatic away from the players that they say are Minions prevents them from conspiring with them, should the Lunatic actually be the Demon. If playing a custom script, put the Empath between players that you want to learn about, or switch players around to prevent them from being poisoned by the No Dashii. Do whatever you need to make the most of which players sit where.",
     "In Bad Moon Rising, most good players will need to be secretive and proactive in order to make the most of their ability. The Chambermaid needs to talk to the players they choose to find out who they are. The Courtier needs to find out which characters are in play. The Sailor needs to find out who to make drunk. Listen to which players are which characters, and do what you can to facilitate their private conversations. If you think the Goon really needs to talk to the Exorcist because there was no death last night, and this could be the result of either of their abilities, seat them next to each other so that they can swap information."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Reposition evil players so that they are neighboring you. This will allow you to talk in private, learn who the other evil players are, and figure out what your strategy is. After the two of you have said what you needed to say to each other, you can reposition them elsewhere in the room.",
     "Sit evil players next to evil players. By repositioning the Minions and Demon so that they are next to each other, they can talk and coordinate better. The Assassin will need to know what the Godfather and the Po are planning, so that they don't both accidentally kill the same player, for example.",
     "Pay particular attention to where position-dependent characters are seated, and adjust the order of players accordingly. For example, a Tea Lady can be repositioned next to an evil player (if the Demon plans on killing one of them tonight). Seating a Lunatic away from the players they believe are their Minions prevents them from talking to those players. If playing a custom script game, put the Empath next to the Recluse to confuse their information, or switch players around to so that the most dangerous characters are being poisoned by the No Dashii. Do whatever you need to make the most of which players sit where.",
     "In Bad Moon Rising, most good players will need to be secretive and proactive in order to make the most of their ability. The Tea Lady needs to encourage the Demon to attack their neighbors, or even get them executed, but without revealing that they are the Tea Lady. The Gambler needs to learn who is in play. The Gossip should be making public statements based on information that they suspect to be false, but don't know for certain. Listen to which players are which characters, and do what you can to prevent useful private conversations. If you think that two good players would really benefit from talking with each other, separate them as much as you can."
    ]
   }
  ]
 },
 "bonecollector": {
  "revision": 2485,
  "flavour": "\"I collect many things. Hair. Teeth. Clothes. Fragments of poems. The dreams of lost lovers. My secret arts are not for you to know but my fee is a mere pittance. Bring me the blood of a noblewoman who died of heartbreak under a full moon, and you shall have your answers.\"",
  "ability": "\"Once per game, at night*, choose a dead player: they regain their ability until dusk.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Bone Collector temporarily gives dead players their ability back.",
     "The Bone Collector must choose a dead player. The chosen player remains dead, but they get their ability to use. If their ability was a “you start knowing” or a “once per game” ability—such as the Virgin, Slayer, Clockmaker, Seamstress, or Juggler—they may use it again, even if it was already used, until dusk falls.",
     "When the Bone Collector chooses a player, that player does not learn they were selected by the Bone Collector, although they find out soon enough when they are woken to use their ability.",
     "If the Bone Collector dies, that player no longer has the ability they regained due to the Bone Collector."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each night except the first, wake the Bone Collector. They either shake their head no or point at any dead player. Put the Bone Collector to sleep.",
     "If they pointed at a dead player, the chosen player regains their ability—mark their character token with the Bone Collector’s HAS ABILITY reminder. (They may need to be woken tonight to use their ability.) The Bone Collector loses their ability—mark them with their NO ABILITY reminder. The next dusk, the chosen player loses their ability—remove the HAS ABILITY reminder."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Bone Collector gives the dead Flowergirl her ability back. That night, the Flowergirl learns that the Demon did indeed vote today. The following night, the Flowergirl once again has no ability.",
     "The Bone Collector chooses the dead Witch. The Witch wakes and curses the Clockmaker. The Clockmaker nominates the following day, and dies.",
     "At night, the Bone Collector chooses the dead Butcher. The following day, after an execution has occurred, the Storyteller prompts the Butcher to nominate again.",
     "During the day, the dead Juggler guesses five players’ characters. That night, the Bone Collector gives the Juggler their ability back. The Juggler learns a \"3\"."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "As the Bone Collector, you'll want to know exactly which characters are dead. Talk to the dead players. Find out if any of them are actually different characters than they said they were when alive. Once there are a number of dead players, you'll be able to make a good decision on which one of their abilities would be most useful to have back in the game. If you think the Demon has changed players, maybe return the Clockmaker ability or the Flowergirl ability? If you need to know which twin is the Evil Twin, maybe return the Town Crier ability, or the Seamstress ability? If you need to figure out whether a Vortox is in-play, maybe return the Dreamer or the Juggler ability?",
     "You'll want to give back the ability of Townsfolk only. Returning the ability of an Outsider, Minion or Demon is not going to be very helpful. Occasionally, you may want a dead Traveller to use their ability again.",
     "Signal to the group that you'd like to use your power on a particular player tonight. Sects & Violets needs all good players to co-operate well, so letting the group know what your intention is can really help. You can even have a private conversation and ask a player whether they would like to have their ability back tonight - they'll usually have an opinion on the matter. The Demon usually won't kill Travellers when there are Townsfolk and Outsiders to kill, so you'll probably live through the night.",
     "Don't signal at all! Give a player's ability back out of the blue! This has the advantage that the evil team doesn't know what you are doing, so can't plan around it.",
     "If you have chosen a player, but things seem a bit wonky the following day - there seems to be a different Minion in play than before, or the wrong number of Minions - then you may have accidentally given a dead Minion their ability back. If you think you have done so, this is still great information, since knowing the alignment of dead players is always helpful. Similarly, if a death occurred last night, but the last few nights have had no deaths, you may have given the dead Demon its ability back in a game where an Evil Twin was keeping the game going."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Talk to the dead players. Pretend that you are trying to figure out which of them is the best for you to use your ability on. This gives you ample excuse to have private conversations with dead evil players.",
     "Target Minions whenever you can. Talk to the Demon to learn who the Minions are, and give them their ability back as soon as you can. You may want to tell the Minion in question that you are going to do so, so that they can claim to have gotten the ability of their bluffed character instead. Usually though, a Minion that gets their ability back for a night will stay quiet about it, and you will too.",
     "Give Townsfolk their ability back, if you are aiming to appear like a good player. The Townsfolk in question will trust you, and if the group trusts them, they'll trust you too, and keep you alive until the final day. You will have gained an important extra vote on the final day, but at the cost of giving the good team an extra piece of information. Do your best to pick a Townsfolk player whose information isn't going to be very helpful.",
     "Pretend to use your ability, but don't. Get a dead Minion to tell the group that they got their Townsfolk ability back last night. Or simply signal to the entire group who you intend to use your ability on tonight, choose the Minion player, and hope they understand that you are faking it. Later in the game, give the Minion their ability back for real.",
     "Tell the group that you gave a particular player their ability back last night, but keep your ability for another time. The player in question (if they are good) will deny that they got their ability back. The group will know that one of you is evil, and will probably exile you to be sure, but you at least throw confusion in as to who might be evil!"
    ]
   }
  ]
 },
 "judge": {
  "revision": 3716,
  "flavour": "\"I find the defendant guilty of the crimes of murder, fraud, arson, larceny, impersonating an officer of the law, practicing medicine without a license, slander, regicide, and littering.\"",
  "ability": "\"Once per game, if another player nominated, you may choose to force the current execution to pass or fail.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Judge can determine whether an execution succeeds or not, regardless of who voted.",
     "The Judge can decide to pardon a player that they think is innocent, to condemn a player that they think is guilty, or vice versa.",
     "If the nominee is pardoned, then they are not executed today, and none of the votes for them count. If the nominee is condemned, then they are executed immediately, regardless of how many votes they received, and regardless of whether another player was about to die by execution. Then the day ends, because there can normally only be one execution per day.",
     "The Judge may use their ability during or after the votes are tallied. However, once a new player has been nominated, then the Judge may only use their ability on this new nominee. The Judge may only use their ability once, and only if a different player made a nomination."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "At any time during a nomination for execution—from the moment that the nomination is declared to the moment before a new player is nominated for execution—the Judge can declare that this execution succeeds or fails. If the Judge declares that it succeeds, the nominated player is executed and you may proceed to the night phase (as there may only be one execution per day). If the Judge declares that it fails, the nominated player is no longer about to die and they are treated as receiving zero votes for execution, and the nomination process continues. The Judge loses their ability—put the Judge’s NO ABILITY reminder token by the Judge token."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Slayer was about to die, but the Po is nominated and every alive player votes, so now the Po is about to die. The evil Judge decides that the Po's execution fails. So, as before, the Slayer is about to die, and the nomination process continues.",
     "The good Judge nominates the Professor. Nobody votes, but the Judge may not use their ability. Later, a Traveller is considered for exile. Once again, the Judge may not use their ability because abilities do not affect exiles. The Grandmother nominates the Goon for execution. The Goon gets only one vote, but the Judge decides that the Goon is executed immediately."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "Save your ability until you need it. In the early stages of the game, you won't really know who to execute or who to save. Wait until the later game, where you have at least some clues to base your decision on.",
     "Watch for who votes and who doesn't, and do the opposite. Since evil players are less likely to vote for evil players, then it is best to use your Judge ability to force an execution to succeed when hardly anyone votes. If hardly anyone has voted, the player is more likely to be evil. Conversely, if lots of players vote, then the player is more likely to be good—use your Judge power to prevent this execution from succeeding. Doing the opposite of what the group wants not only puts the odds in your favor, but makes sure that you are actually using your ability to full effect. There is no point in forcing an execution to pass if it would have passed anyway.",
     "...or is there? When the Demon is nominated and gets just enough votes to be executed, the evil team will usually panic and scramble to nominate a good player immediately so that they can vote and kill a good player instead of the Demon. If you believe that this is the situation, you can use your Judge power to force the current execution to succeed, preventing any chance that the evil team can avoid the Demon's execution. You can \"lock in\" the current execution, and there is nothing that they can do about it.",
     "Get a feel for the room, and Judge when the players are thinking about exiling you. Any good team worth their salt will exile a Judge that has not used their ability on the final day, but some groups will want to do so even sooner. With the threat of a Shabaloth or a Po lurking as a possibility, or even an Assassin or Godfather to cause extra deaths at night, the good team can never be sure when the final day actually is—they may start thinking about exiling you prematurely. This has nothing to do with you appearing suspicious. It's just clever playing, because an evil Judge that is alive on the final day is so dangerous as to cause an auto-win for evil. If you can read the room and guess when the tide is turning against you (even if most players think that you are good), then make sure to use your ability before that happens.",
     "It is usually best to use your ability to save a player from execution than to force an execution to succeed. Most players that are executed are good. The odds are, you'll be saving a good player from death, and probably gaining a trusted ally in the process.",
     "Don't nominate. Players that you nominate can still be executed, but you can not use your Judge ability to force them to be executed. If you really want to execute a particular player, wait until another player nominates instead. If no players are nominating the player that you want, talk to players in private and make allies. Ask players to nominate on your behalf. You can even \"encourage\" player A to nominate on your behalf, or else player B will nominate player A. That should get the ball rolling!"
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Use your ability as early as you can. If you force an execution of a good player—great! If you prevent an evil player dying—great! As long as you know who is good and who is evil, you can not use your ability incorrectly. It is always helpful. Even if you are exiled immediately after using your ability, it is still worth it. An evil Traveller that helps their team this much has played their part and nudged the scale noticeably towards evil.",
     "It is usually best to use your ability to force an execution to succeed as opposed to preventing an execution. If you force an execution to succeed, you are definitely having an effect. If you prevent an execution from succeeding, the good team may still want to execute the same player the following day. In this case, you'll need to come up with some valid-sounding reasons why you saved the player in question from death. This is not hard to do though... you can tell them that most players are good and that you were just playing the odds, you can tell them that you wanted to use your ability before the town exiled you, or you can tell them that another player is more suspicious instead and killing the first player was a waste of valuable time. Whatever works for you.",
     "If you are more talented at looking evil than looking good, look evil. Look just evil enough to arouse the suspicion of one or two players, and then save a good player from being executed late in the game. If a few good players think you are evil, they will think that you saved an evil player, and do their best to get that player executed again the following day. This delaying strategy can win the game for you if timed well, because every time you delay an execution by a day, the Demon attacks that night, reducing the number of good players alive, and bringing the final day evil victory closer, or getting the wrong player executed at a later, more opportune time. Ask yourself this question: If just 3 players are left alive, would you rather that the Gossip died yesterday, or is still alive today and looking as suspicious as all heck? It can be extremely useful to have good players that look evil alive on the final day, because they will get executed instead of the Demon.",
     "If you want to nominate, go ahead and nominate evil players, even the Demon. You will always have the excuse that you can't force the execution to succeed, because you can't use your Judge ability if you were the one to nominate. You'll need to judge the room though—is this a group that will interpret \"The Judge cannot force this execution to succeed\" to mean \"The Judge is not really keen to kill this player. It is a frivolous nomination.\" or \"The Judge can not kill this player. We need to all vote to do so.\"?",
     "If the good team is foolish enough to allow you to survive until the final day, you can snatch a cheap and nasty victory. Ask an evil player to quickly nominate a non-Demon player, and then force the execution to succeed. Before the good team knows what is happening, a player is dead, the night is falling, and evil has won."
    ]
   }
  ]
 },
 "apprentice": {
  "revision": 3721,
  "flavour": "\"For years have I travelled, studying the ways of The Craft. Which craft, you ask? Simply that of the simple folk. Nothing to worry about. Not yet.\"",
  "ability": "\"On your 1st night, you gain a Townsfolk ability (if good) or a Minion ability (if evil).\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Apprentice has either a Townsfolk or a Minion ability.",
     "A good Apprentice gains a Townsfolk ability. An evil Apprentice gains a Minion ability. They have this ability until they die.",
     "The Apprentice learns their ability on their first night, and they may act that night if the character whose ability they gain would do so.",
     "Only abilities listed on the character sheet may be gained.",
     "If the Apprentice gains an ability that normally only functions on the first night of the game, such as the Grandmother's, it functions on the Apprentice's first night instead.",
     "The Apprentice does not literally become the character whose ability they gain. They are the Apprentice, a Traveller, so they may be exiled but not executed, and they do not count toward the number of alive players to see if evil wins due to just two players being alive. Also, other characters' abilities that detect characters would detect the Apprentice as the Apprentice."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During the first night after the Apprentice enters play, wake the Apprentice. Show them the YOU ARE info token, then a Townsfolk or Minion token. In the Grimoire, replace the Apprentice token with that character token, and mark them with the IS THE APPRENTICE reminder. That player remains the Apprentice but gains the ability of their character token.",
     "You will almost certainly want to choose a not-in-play character ability, because there is only one of each character token and the Apprentice needs to use that token."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The evil Apprentice gains the Assassin ability. That night, they kill the Fool.",
     "The good Apprentice gains the Fool ability. They are exiled and do not die. While the exile process itself cannot be affected by abilities, the Traveller dies after the exile is decided. In this case the Fool would die, but remains alive.",
     "The good Apprentice gains the Chambermaid ability. From now on, they learn who wakes at night. Later, the Gambler guesses that the Apprentice is the Chambermaid. The Gambler dies, because the Apprentice is not the Chambermaid."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "The strategy that you employ will depend almost entirely on which Townsfolk ability you gain. If you become the Gambler, then play the game as you would a normal Gambler. If you become a Sailor, then play the game as if you were a Sailor.",
     "Feel free to lie about which character ability you gained. If you lie that you gained the Courtier's power, you may successfully lure the Demon into attacking you. The good team losing a Traveller at night is a much more favorable outcome than the good team losing a Townsfolk (because Travellers don't count as players for evil's \"two players left alive\" victory condition), so by tricking the Demon into attacking you, you've helped the good team. Similarly, you can lie about who you are to prevent the evil team from attacking you. An Assassin is unlikely to use their precious ability to kill an Apprentice Fool... but they may do so to remove an Apprentice Exorcist!",
     "It is possible that you become the same character as someone else in play, but it is unlikely. Since there is only 1 of each token, the Storyteller will more often give you a not-in-play character's ability. Treat any players claiming to be the same character as you with suspicion."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "The strategy that you employ will depend almost entirely on which Minion ability you gain. If you become the Mastermind, then play the game as you would a normal Mastermind. If you become a Devil's Advocate, then play the game as if you were a Devil's Advocate.",
     "Pick a Townsfolk character, and claim to have gained that role's ability. If you were the good Apprentice, you would have been woken and shown a Townsfolk whose ability you gain. Be prepared for the other players to ask you questions about which Townsfolk ability you have, and how you are using it.",
     "If you claim to be the same character as a good player, you can either claim that the Storyteller has given you a duplicate ability as that player (which is not common, but possible), or that that player is lying about who they are. Either way, it's not the end of the world, but you may have to contend with that player one on one if you want to survive.",
     "Your ability will be extremely helpful to the evil team, but only if you can learn who they are and coordinate with them. As the Devil's Advocate, you can save evil players from death, but you'll need to know who they are first. As the Assassin, you can kill any good player needed, but you'll need to know which players are good first. As the Mastermind, you can win the game by getting the Demon executed, but you'll need to communicate to the Minions that this is what you are doing so that they know to vote. If you are the Godfather, you'll need to know which players are Outsiders, and not Minions pretending to be Outsiders. Whichever Minion ability you gain, you'll work best if you can talk to the Demon, let them know that you are evil, find out who the Minions are, and communicate with them well."
    ]
   }
  ]
 },
 "beggar": {
  "revision": 3724,
  "flavour": "\"Alms for the poor, good sir? Spare a coin, madam? Thank you. God bless! You're a right kind soul and no mistake! I'll have some swanky nosh tonight, I will!\"",
  "ability": "\"You must use a vote token to vote. If a dead player gives you theirs, you learn their alignment. You are sober & healthy.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Beggar cannot vote unless someone gives them a token.",
     "The Beggar cannot raise their hand to vote at all unless they have a vote token.",
     "When they do vote, they lose one vote token. If they have more than one, they may only use one at a time.",
     "Only a dead player may give their vote token to the Beggar, after which that dead player cannot vote. Each dead player decides for themself whether to give the Beggar their vote token. No one, including the Beggar, may move a player's vote token on their behalf.",
     "When a player gives their vote token to the Beggar, the Beggar learns whether that player is good or evil.",
     "The Beggar can still nominate freely, and can still vote for an exile freely, because exiles are not affected by abilities.",
     "If the Beggar dies, they gain one vote token to use while dead, just like any other character would. However, the Beggar loses all their previously acquired vote tokens.",
     "If the Beggar would become drunk or poisoned, they do not.",
     "The ability to donate vote tokens is unique to the Beggar ability. Players may not give their vote token to a player that is not the Beggar, whether or not a Beggar is in play."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "The Beggar cannot vote unless they have a vote token. They lose one vote token each time they vote.",
     "During the day, a dead player can declare that they give their vote token to the Beggar. Transfer the vote token to the Beggar and privately tell the Beggar the alignment of that player."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Beggar cannot vote. On the fourth day, Sarah gives her vote token to the Beggar. The Beggar may now vote once and learns that Sarah is good. The Beggar is evil and tells the group that Sarah is evil.",
     "The good Beggar has three vote tokens. Doug gives the Beggar his vote token, and the Beggar learns that Doug is evil. That day, the Beggar dies and loses all their vote tokens except for one."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "You definitely want to learn the alignment of at least one player, but don't get too greedy. Learning 1 or 2 players' alignments could mean that 1 or 2 good players can no longer vote—this is probably acceptable. But learning 5 players' alignment could mean that 5 good players can no longer vote—and that gives evil the majority vote at the next execution, granting evil the win. Gain a vote token or two... or three... but know when to stop.",
     "Tell the truth about good players who give you their vote token. You trust them. They will probably trust you. Have a private conversation about your combined strategy for the future, and tell the group that they are good. You can trust whatever information this good player has due to their character ability, so use that to your advantage and let them help you decide who to vote for.",
     "Lie about a good player who gave you their vote token. If you tell the group that a good player is in fact evil, the Demon or its Minions may seek you out and tell you who they are, believing that you are evil too. This could be amazing information. Either way, you'll want to tell the group that you were lying before the game ends, and reveal your strategy to them, otherwise they may believe that you are evil, or that the good player who selflessly gave you their token is evil.",
     "If an evil player is foolish enough or brave enough to give you their vote token, tell the truth about their alignment. Tell the group that the player is evil, and be prepared for that player to accuse you of being evil. Since it is rare for evil players to give their vote to a good beggar (but some will do so because it is so unexpected), you may find it difficult to convince the group that they are evil. It will be easier to convince the group if you can get a good player's vote token as well, as that good player will probably help you.",
     "If an evil player has given you their vote token, you may want to lie about their alignment. Tell the group they they are good—this may convince the evil players that you are evil, and will encourage more evil players to give you their vote token. On the final day, you can reveal the truth.",
     "You can't vote. So, when you do get a vote token, use it very, very wisely. This is especially important because you may have removed a good player's ability to vote when you took their token, which means that good has less voting power overall. Make your vote count by saving it until the final day, or waiting to use it when your vote will decide whether a player is executed or not.",
     "Be proactive in getting players to give you their vote token. Ask. Demand. Bargain. Beg. Others will not usually volunteer to give you their token, because they have other things on their mind, but will often consider it if you pester them a little."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Learn the alignment of as many players as possible. Take vote tokens from as many players as possible. Even though by talking to the Demon you can learn the alignments of all players quickly, the more players that give you their vote tokens, the more players will not be able to vote on the final day. You'll be able to vote as much as you want, and that is a powerful enough ability to win the game. Good players often don't realize how powerful their dead vote is—1 player giving it away to an evil Beggar might not make much difference, but 4 players doing so will make a huge difference.",
     "When good players give your their token, tell the truth about their alignment in order to gain their trust. If you publicly tell the group that a good player is good, that goes some way in confirming their legitimacy (and therefore their information), but you may be able to convince more players to give you their token. You can lie about their alignment at a later date.",
     "Lie about good players' alignments, if you think that you can get away with it. It is much more common for good players to give their vote tokens to Beggars, so claiming that an evil player has done so is a difficult bluff. But, it is possible, and if you succeed, you have not only convinced the group of the illegitimacy of their information, you have gained a vote and convinced them of your goodness. The good player will kick and scream and do everything they can to convince the group that you are evil, so be prepared.",
     "Lie about evil players alignment, if evil players give you their tokens. There is usually not much to be gained by telling the group that an evil player is evil, beyond making yourself look good. Sure, you'll get the benefit of looking more trustworthy (and maybe even getting another player to give up their vote token), but you've sacrificed the evil player to do so. The Chef, Empath, Investigator and Undertaker in particular are very good at using the simple fact that one player is evil to deduce the alignment of several other players.",
     "Tell the truth about evil players to build trust. But do so rarely. Very rarely. Since it is so unlikely that an evil Beggar would actually tell the group the truth about an evil player's alignment, when you actually do it, it may be believed. You'll want to make sure the payoff is worth it though. It can be worth it if the evil player was heavily suspicious anyway, or if the evil player was the third or fourth player to give you their vote token. In such circumstances, building the group's faith that you are good can give you the edge and keep you alive.",
     "Use your vote wisely or throw it away. Either way, it doesn't really matter. What is important is that you look like you use your vote wisely, and that you save at least one vote token for the final day. The final day is all that really matters, so who you vote for before that point is mostly about making you look trustworthy so that you can survive until the final day.",
     "Be proactive in getting players to give you their vote token. Ask. Demand. Bargain. Beg. Others will not usually volunteer to give you their token, because they have other things on their mind, but will often consider it if you pester them a little."
    ]
   }
  ]
 },
 "deviant": {
  "revision": 3694,
  "flavour": "\"'Twas the lady's quip, forsooth.\"",
  "ability": "\"If you were funny today, you cannot die by exile.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Deviant can avoid being exiled—as long as the Deviant was amusing today.",
     "The Deviant can amuse the group in any way they choose. Generally, verbal means such as jokes, funny stories, or witty remarks will suffice.",
     "The Storyteller is the judge of whether the Deviant was funny or not."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If the Deviant would be exiled, you may declare that the Deviant remains alive.",
     "It is best to be forgiving and treat even a slightly funny Deviant as funny. It can be tough to be funny when one is expected to be, after all.",
     "If the player would prefer, you may determine different criteria for whether the Deviant is exiled. If being \"funny\" is difficult, you may reward the Deviant who \"creates a positive mood\" or \"is helpful to others\" instead. The Deviant is not a serious character, and it is meant to encourage laughter, lightheartedness, and fun, so adjust the Deviant rules to your players' needs and talents."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The evil Deviant cracks a few jokes, and gets a few laughs, but the players nevertheless decide to exile them. Even though there are enough votes, the Storyteller decides to keep the Deviant alive.",
     "On the third day, the Deviant was slightly funny. The players exile the Deviant, but the Deviant does not die. On the fourth day, the Deviant was not very funny, is exiled, and dies."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "Oh man. If you are hoping that this wiki entry will teach you how to be funny, you are in trouble. See if you can get a giggle. Do your best, and use your words to lighten the mood—even setting a good vibe might be enough to avoid dying. Above all, relax, be yourself, and be OK with not being funny, should it pan out that way. Sometimes we all fall flat. Good luck :)",
     "If you are the Deviant, but find it too much of a challenge to be funny on call, talk to the Storyteller. Together, you may determine different criteria for whether the Deviant is exiled. Instead of \"being funny\", you could \"create a positive mood\" or \"be helpful to others\". The Deviant is not a serious character, and its purpose is to provide an avenue for laughter, lightheartedness, and fun, so talk to the Storyteller about adjusting the Deviant criteria to your needs and talents.",
     "Some personal favorite comedy routines for people in need of inspiration: Steve Wright and Larry Miller."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Oh man. If you are hoping that this wiki entry will teach you how to be funny, you are in trouble. See if you can get a giggle. Do your best, and use your words to lighten the mood—even setting a good vibe might be enough to avoid dying. Above all, relax, be yourself, and be OK with not being funny, should it pan out that way. Sometimes we all fall flat. Good luck :)",
     "If you are the Deviant, but find it too much of a challenge to be funny on call, talk to the Storyteller. Together, you may determine different criteria for whether the Deviant is exiled. Instead of \"being funny\", you could \"create a positive mood\" or \"be helpful to others\". The Deviant is not a serious character, and its purpose is to provide an avenue for laughter, lightheartedness, and fun, so talk to the Storyteller about adjusting the Deviant criteria to your needs and talents.",
     "Some personal favorite comedy routines for people in need of inspiration: Billy Connolly and Rowan Atkinson."
    ]
   }
  ]
 },
 "scapegoat": {
  "revision": 3728,
  "flavour": "\"Good evening! Thank you for inviting me to the ball. I'm not from around here, but you sure seem like a friendly bunch, by golly. I'm sure we'll get along just dandy. What's all that rope for?\"",
  "ability": "\"If a player of your alignment is executed, you might be executed instead.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Scapegoat is executed instead of an ally.",
     "If the Scapegoat is evil, they might die instead of an evil player dying. If the Scapegoat is good, they might die instead of a good player dying. When exactly this happens is up to the Storyteller. This can only happen due to an execution, not death by other means such as a Demon or Slayer.",
     "The Scapegoat being killed still counts as an execution, so no more nominations occur today.",
     "As always, players do not learn the alignment of the Scapegoat when they die."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "If a player of the same alignment as the Scapegoat would be executed, you may choose that the Scapegoat is executed instead. The Scapegoat dies.",
     "It is best to use the Scapegoat's ability before the final day, because a Scapegoat that remains alive on the final day will almost certainly be exiled. You should always use an evil Scapegoat's ability to prevent evil from losing the game."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Fortune Teller is about to be executed, but the Storyteller chooses to execute the good Scapegoat instead. The Fortune Teller lives and the Scapegoat dies. That night, the Undertaker learns that a Scapegoat was executed today.",
     "The Poisoner is about to be executed, but the Storyteller chooses to execute the evil Scapegoat instead. The Storyteller could have let the Poisoner die as normal, but chose not to.",
     "The Spy is about to be executed. The good Scapegoat dies instead, because the Spy is registering as good."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "Stay alive, however you can. Lay low and don't tempt the Demon into attacking you. Avoid getting exiled until after your ability triggers. If you can live long enough for you to die in place of an executed player, that helps enormously. The Storyteller will often wait for the second half of the game for your ability to make your ability trigger, so be patient, and play it safe.",
     "When the Storyteller declares that the players kill you instead of the normal executee, this is great! Talk to the player you saved in private. You know that they are good, and they know that you are good. Work together, vote together, and win together. Encourage them to tell you any information that they have due to their character ability, and any information that they have due to other private conversations they have had. Do whatever you can to keep this player alive, and save your vote for when they vote too.",
     "Vote liberally, and try to convince others to do the same. If you execute an evil player, that's great! The Demon will often bluff as a powerful information-gathering character that the good team doesn't want to execute, so taking a chance on executing the Fortune Teller might help your teammate enormously. If you execute a good player, you might be executed instead, which is what you want—you can keep that very real Fortune Teller alive!",
     "After you have talked to the player whose life you saved, do whatever you can to convince the rest of the group that they are good. You have two publicly known facts to help you do this:",
     "Most Travellers are good. The odds that you are good, are good, therefore the odds that the player you saved is good, are good.",
     "Both you and the player you saved are the same alignment. If there is a Chef or Empath in play, their information would need to be congruent with you both being the same alignment. If an Investigator or Fortune Teller is in play, their information may be incongruent with you both being evil. It is rare that a piece of information such as \"two players are the same alignment\" becomes publicly known, so use it to the full.",
     "Beware of the Spy! If they get the votes, you, the poor, innocent, good Scapegoat might be executed instead! You at least learn that they weren't the Demon when you were executed, so it's not all bad news!",
     "Feeling devious? Go up to a player you don't trust and tell them you're evil. Convince them to get themselves executed so you can 'prove' you're on the same team—only to watch them get executed for their crime of believing you. One Minion (or even Demon!) down.",
     "To help convince the group that you are good, make the argument that another Traveller in the game is evil. Whether they are actually good or evil doesn't really matter to you. What does matter is that if the group thinks that one of them is evil, they will believe that you are good, because the chance of there being 2 evil Travellers is small. A group that believes that you are the good Traveller will keep you alive long enough for you to use your ability, and will believe that the player whose life you save is good too. And you never know, maybe the Traveller that you are throwing under the bus actually is evil after all!"
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Stay alive, however you can. So that the Demon doesn't kill you, either talk to the Demon to let them know that you are evil, or otherwise get a message to them. Avoid getting exiled no matter the cost. The Storyteller will almost always wait until the Demon is executed for your ability to trigger, so you remaining alive until that happens will save the evil team from defeat. Sometimes, the Storyteller will make your ability trigger when a Minion is executed instead. If this happens, that's still great, because at least that Minion gets another night and day in the game.",
     "You are that rare beast, an evil Traveller who can prove themselves evil to their Demon! If they get the votes and you're executed instead, they know that you must be their ally!",
     "If the good team begins to think that you are evil, it may be best to die. Either get yourself exiled, or get the Demon to kill you. If you live, and your ability triggers when a Minion dies, the good team will believe that the Minion you saved is in fact evil. This may give them all the information they need to deduce who the Demon is.",
     "When the Storyteller declares that the players kill you instead of the normal executee, this is great! Talk to the player you saved in private, just as if you were a good player. You can talk about the weather, football, whatever. As long as the good team believes that you are good, they will believe that the player you saved is good. If this player is the Demon, this strategy could win you the game. If this player is a Minion, they get to keep their ability and their daily voting power.",
     "If the game is near to a close, and you died in place of a Minion, it may be best if you look as evil as possible to the group. The following day, if just 3 or 4 players are left alive, the good team will probably execute the player you saved, believing them to be the Demon. If you look evil, the good team thinks that the Minion is evil, and may not click that they are not in fact the Demon. This strategy may still be useful if 5, 6, or even 7 players are still alive. Convincing the group to execute a Minion (again) at least means that they are not executing the Demon, and good loses precious time and votes in the process.",
     "Do whatever you can to convince the rest of the group that the player whose life you saved is good. This may be an uphill struggle, depending on the number of other Travellers in play. Since the group will know for a fact that you are both the same alignment, they may be able to use this information to prove or disprove other player's alignments. Pay attention, and focus on discrediting key players. For example, if the Imp just got executed but saved by you, and the Empath is sitting next to you and knows that one of their neighbors is evil, you will need to completely discredit either the Empath, or their other living neighbor... otherwise it's curtains for team evil."
    ]
   }
  ]
 },
 "bishop": {
  "revision": 3710,
  "flavour": "\"In nomine Patris, et Filii, et Spiritus Sancti... Volumus Dei. Deus vult nobis.\"",
  "ability": "\"Only the Storyteller can nominate. At least 1 opposing player must be nominated each day.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Bishop prevents players from nominating at all. Instead, the Storyteller does all nominating.",
     "The Storyteller makes nominations during the nomination process instead of the players, and the Storyteller may nominate as few or as many players as they wish. To make things fair, they must nominate at least one player whose alignment is opposite the Bishop's alignment each day.",
     "The Bishop does not alter who can and cannot vote. Each player may do so normally.",
     "Since Travellers are exiled, not executed, any player may call for the Bishop or another Traveller to be exiled."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "Each dawn, mark the good Bishop with their NOMINATE EVIL reminder, or mark the evil Bishop with their NOMINATE GOOD reminder.",
     "During the nomination process for execution, the players cannot make nominations, but you can. (Voting happens as normal.) When you nominate a player whose alignment is opposite the alignment of the Bishop, remove the Bishop's reminder. You cannot end the nomination process if the Bishop is marked with their reminder.",
     "Usually, you'll want to nominate about three to five players each day, with at least one of them being evil. You do not have to nominate the Demon each day, but you should nominate all alive players on the final day. Which players you nominate is up to you, but it's best to nominate more evil players if the Bishop is good, and to nominate fewer evil players if the Bishop is evil."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "The Bishop is good. On the first day, the Storyteller nominates the Demon, a Minion, and two Townsfolk. On the second day, the Storyteller nominates a Minion and Outsider.",
     "The Bishop is evil. The Storyteller has nominated nobody. However, the Storyteller must nominate at least one good player today, so they choose the Minstrel. The next day, the Storyteller nominates four good players and the Demon. The Bishop is exiled that day, and now the players may continue the nomination process normally."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "Pay very close attention to who the Storyteller nominates each day. Every day, the Storyteller must nominate at least one evil player. Usually, the Storyteller will nominate only one evil player and several good players. Pay attention day after day, and narrow down the pool of possible evil players. For example, if on day 1 the Storyteller nominates the Fool, the Chambermaid and the Tinker, then the day after nominates the Tinker, the Exorcist, the Grandmother and the Sailor, you can assume that either the Tinker is evil, or the Tinker is good, and 1 of each of the other groups of characters is evil.",
     "Stay alive. You know you are good. You know that you are getting useful information each day. But, the other players don't. What they see is probably a player that is preventing them from nominating, and little more. You'll need to convince the good team to keep you alive—even though it is in their best interests to do so. Share what you learn, or vote how they want you to vote—do anything you can to stay alive long enough to gather some clues on who is good and who is evil.",
     "On the final day, the Storyteller will definitely nominate the Demon. If the Storyteller just nominates two players on the final day, you'll have narrowed the possible Demon candidates down to 2 players instead of 3. This is significant. If you can convince the other players that you are good, they will gain the benefit too.",
     "You get more powerful as the game progresses. If there are 12 players alive, the Storyteller can nominate a lot of players. But if there are just 4 players alive, the Storyteller will probably be nominating 4 or fewer players. Ideally, you want the Storyteller to nominate either 2 or 3 players in a day—the fewer, the better. Whilst you have no control over what the Storyteller does, what you can do is put your attention on the times when the fewest players were nominated during the day."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "Do whatever you can to convince the group that you are good. Some Travellers don't really mind whether the group believes that that they are good. The Judge, or the Voudon, for example, can use their ability and gain a benefit no matter what the good players think. But if the good players get even a whiff that you might be evil, they will exile you immediately and your ability will not have been very helpful. However, if you can survive for several days, your ability is devastating, because not only are evil players not being nominated (generally—the Storyteller may do so every so often to keep up appearances), but the good team will be focused on deducing who is evil based on who is being nominated... and all their conclusions will be false.",
     "Vote as often as you can. You have the perfect excuse—that the nominated player is probably evil! After all... you are the good Bishop, aren't you? If the good team believes that you are good, then they should be voting for each possible executee as well. With no Bishop in play, it is possible for all nominations during a day to be nominations of good players. But with a good Bishop in play, there is always an opportunity to kill an evil player. If you have convinced the group that you are good... vote, vote, vote.",
     "On the final day, ask the group if they wish to exile you. Most Storytellers will nominate the Demon on the final day regardless of your alignment, so you are not losing much if you die. And, the fact that you are asking to be Exiled usually works to help you not be exiled!",
     "Whenever a day ends where only good players were nominated, spend as much time as you can the following day directing the group's attention to the \"fact\" that at least one of yesterday's nominees was evil. If say, 4 players were nominated yesterday, you can generate a lot of suspicion about those 4 players, and maybe get one (or two, or three!) of them executed in the following days. Every day you direct the good team's attention to killing themselves is a day that the Demon lives, and the evil voting balance is tipped towards evil. Even if you don't end up getting these players executed, turning the discussion away from more dangerous topics and towards the completely useless topic of \"which of these 4 players is evil?\", you can waste the good team's time, energy and focus on pointless diversions."
    ]
   }
  ]
 },
 "voudon": {
  "revision": 3712,
  "flavour": "\"Byen venu. Sit down. Breathe deep. Enter the land of the dead. See with their eyes. Speak with their voice. Yon sel lang se janm ase.\"",
  "ability": "\"Only you & the dead can vote. They don't need a vote token to do so. A 50% majority isn't required.\"",
  "sections": [
   {
    "heading": "Summary",
    "items": [
     "The Voudon lets the dead vote as if they were alive, but prevents alive players from voting.",
     "The dead and the Voudon may vote as many times per day as they wish. They do not need a vote token to vote, and do not lose their vote token when they do so. Alive players cannot vote. It is not the case that they may put their hand up but the votes don't count—their hands must stay down during voting.",
     "The number of votes required to execute a player is no longer half or more of the alive players. The player with the most votes is executed each day, but even a single vote is enough to execute a player if no other player gets more votes.",
     "The Voudon does not alter who can make nominations. As normal, alive players may make nominations, and dead players may not. Since Travellers are exiled, not executed, all players, alive or dead, may support exiling the Voudon or other Travellers.",
     "If a player is about to die and then the Voudon is exiled, that player is still about to die and nominations continue, but alive players vote as normal. If a later nomination gets more votes and it tallies to half or more of the alive players, this new player is about to die instead."
    ]
   },
   {
    "heading": "How to Run",
    "items": [
     "During votes for execution, only dead players and the Voudon may raise their hand to vote. The dead may vote even if they have no vote token, and voting does not use a vote token. If a nominee gets at least one vote, they are about to die by execution until a different player gets more votes."
    ]
   },
   {
    "heading": "Examples",
    "items": [
     "There are twelve players alive, and three dead. An alive Innkeeper nominates the Moonchild. Of the four players that can vote—the Voudon and the three dead players—three do. All other nominees today get fewer than three votes, so the Moonchild dies.",
     "It is the first day. Only the Voudon can vote, but does not. The players call for the Voudon to be exiled. Five players support the exile, and seven oppose. The Voudon lives.",
     "Two dead players vote for the Mastermind to be executed. Then the Voudon, the dead Fool and the apparently dead Zombuul all vote for the Gossip. The Gossip is executed."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are good)",
    "items": [
     "You start the game extremely powerful, but get less and less powerful as the game progresses. On the first day, you decide who is executed, since you are the only player that can vote. Make the first day your best day, by putting a lot of thought into who you want to die. You have the authority to choose, so kill an evil player if you can. Execute on the first day, no matter what, because if you don't, you won't have the same voting power tomorrow.",
     "The more evil players that you kill, the more dead evil players will be voting. This means that the best case scenario (for a game with three Minions) after 3 days, is that 3 dead players are evil, and more or less controlling who is executed next. If you suspect that this is the case, call for your own exile, because when you die the voting power goes back into the hands of the living, good players.",
     "The more good players that die, the more that the good team controls the vote. Sometimes, it might be worth killing players that you suspect of being good just to get a few more good votes and a few less evil votes the day afterwards. This strategy relies on you staying alive, so make sure you have the good team's support. If you don't, remember that they can exile you just as easily as any other Traveller.",
     "On the final day, remember that the dead have all the power. The living players should be talking to the dead like sleazy politicians campaigning for votes. The living are still the players making the nominations, but more often than not, all living players will be nominated on the final day anyway, which means the dead decide who wins, and who loses. Engage the dead players. Talk to them. Listen to them. Build trust and coordinate with them. Involve the dead players as much as possible, because active dead players are more likely to make good decisions, and passive dead players are more likely to be bamboozled by evil players' lies and vote counter-productively."
    ]
   },
   {
    "heading": "Tips & Tricks (if you are evil)",
    "items": [
     "For the first few days of the game, you will have enormous power to get good players killed. On the first day, you can kill any good player of your choice, since you are the only voting player. On the second day, with 2 or 3 players voting, you still have a strong possibility of swinging the votes you don't like in the direction of players you want to die, and not those you don't. From the third day onward, your personal voting power is much the same it would be in an ordinary game. Use those first two days wisely by getting as many good players killed as possible, and by killing specifically the players that will cause the most trouble if left alive.",
     "If you have done your job well and all the dead players are good, you can call for your own exile—once you die, only the living may vote again as normal. This means that the voting power is once again in the hands of the evil players! Double whammy.",
     "Alternatively, you can kill an evil player or two in the first few days. This will mean that the evil team controls the voting process by sheer numbers in the mid-game, which is very powerful. With just 3 evil players and 3 good players voting, for example, it will be impossible for the good team to execute who they want to. Even with 2 evil players voting and 4 good players voting, good will need to coordinate extremely well to offset the enormous sway of the evil voting bloc. When you are the Voudon, death is not the end for evil players... many become significantly more influential.",
     "Engage the dead as much as possible, but discourage them from taking an active part in figuring out who is who. If YOU are the only person that really cares what the dead think, and you act as the coordinator between the dead players, who do you think that they will vote for on the final day? The player that you told them to vote for. Many living players only communicate with the living players. This is a mistake, but doubly so when the Voudon is in play, because the dead hold all the power. If you arrange things so that the living players are doing all the talking, and the dead are sitting there passively (or talking among themselves, or just to you), then the massive power of the dead will be overlooked, and they will vote foolishly. Ignore the living players, and make the dead players your friends and confidants, and victory is assured."
    ]
   }
  ]
 }
};

// Rules_Explanation, revision 1310
const RULES_HTML = [
 "<p>The rules sheet describes all the major things that a new player will need to know to start playing. Simply read out the text written on this sheet to the group, or let those who want to read it do so privately.",
 "</p>",
 "",
 "<p class=\"stage-note\">Part of the rules sheet will prompt you to talk about various hand signals. You’ll want to demonstrate these hand signals as you go, since some players learn visually.",
 "</p>",
 "",
 "",
 "<p class=\"stage-note\">If you wish, you can read out the part of the rules sheet that talks about nominations and executions now, but most players will learn this better if you read it out later on, when the first nomination for execution begins.",
 "</p>",
 "",
 "<p class=\"stage-note\">There is a duplicate rules sheet on the reverse side of the Traveller sheet, kept under the Town Square. To save time, get a veteran player to read out the rules from this sheet, so you don’t have to. While they are explaining the rules, you can set up the game.",
 "</p>",
 "",
 "<h3 class=\"rules-head\">Before the Game Starts</h3>",
 "<p><b>A long time ago</b> in the sleepy town of Ravenswood Bluff, during a hellish thunderstorm, on the stroke of midnight... you hear a scream. Rushing to the Town Square to investigate, you find your beloved Storyteller, myself, has been murdered... impaled on the hour hand of the clocktower, blood dripping onto the cobblestones below. You assume that this is the work of a Demon, and you are",
 "correct—a Demon that kills by night and takes on human form by day.",
 "</p><p>You are about to receive either a red or blue token. If blue, you are good. If red, you are evil. The aim of the game if you are good is to find and execute the Demon. If the Demon dies, good wins. The aim of the game if you are evil is to destroy the town. If just two players are left alive, evil wins.",
 "</p><p>The game is split into two phases: a day phase and a night phase. During the day, you talk. You will each have a secret identity, a character on the list. Generally, the good players share whatever they know and attempt to find out who is who. Most good players will be telling the truth, but some have an incentive to lie. If you are evil, you should definitely be lying! It is best to pick a good character to pretend to be, spreading as much false information as possible.",
 "</p><p>During the night, everybody closes their eyes. I will wake some players so that they can use their ability or gain some type of information. At night, I will be silent, but communicate using the following signals: <i>(Demonstrate the following as you talk.)</i>",
 "</p>",
 "<ul><li>2 taps on your shoulder or your knee means <b>EYES OPEN</b></li>",
 "<li>This means <b>EYES CLOSED</b></li>",
 "<li>This means <b>YES</b> and this means <b>NO</b></li>",
 "<li>This means <b>GOOD</b> and this means <b>EVIL</b></li>",
 "<li>This means <b>0, 1, 2, 3</b> and so on</li>",
 "<li>To choose a player at night, just point to them like <b>THIS</b></li></ul>",
 "<p>Most of you will die. This is a good thing! In Ravenswood Bluff, death is not the end. Some players may even want to die, as they gain information when they do. If you are dead, you still participate in the game, you may still talk, and you still win or lose when your team wins or loses.",
 "</p><p>There is a lot of information in this game. However, some of it might be wrong. If you are drunk or poisoned, you have no ability, but I will pretend that you do. I am allowed to lie to you—any information that you get may be incorrect, but you will not know if you are drunk or poisoned. For example, if you are the Drunk, you drew a different character token out of the bag and only I know that you are actually the Drunk. Or, if the Poisoner poisons you, you may still wake at night to use your ability, but it won’t work.",
 "<br/><br/>",
 "</p>",
 "<h3 class=\"rules-head\">Four Rules</h3>",
 "<p>This can be a lot of information to take in at once, so to keep things simple, there are only four things you need to remember:",
 "</p><p>1) <b>You may say whatever you want at any time.</b> This is a talking game. You can talk publicly with the group or have private conversations, it is up to you.",
 "</p><p>2) <b>No peeking.</b> Please keep your character token a secret, and never look into the Grimoire, as it contains all the game characters. If you see something you shouldn’t, it will spoil the fun.",
 "</p><p>3) <b>Ask me any questions you need to.</b> If you get confused, or don’t understand how your character works, or don’t understand how the character that you are pretending to be works, or if something happens at night that you don’t understand, or you just need some strategy advice... whatever it is, please ask. I’m neutral, and my job is to help you understand the rules and have fun playing. Let me know when you have a question, and we can talk in private so that nobody knows what question you asked.",
 "</p><p>4) <b>Play nice.</b> This is a game about deception and trickery, so please treat others with respect and consideration. Kill with grace, and die with dignity.",
 "<br/><br/>",
 "</p>",
 "<h3 class=\"rules-head\">Before the First Nomination</h3>",
 "<p><b>I am about to call for nominations.</b>",
 "To nominate a player, simply say who. For example: “I nominate Bob.” When a player is nominated, everyone votes on whether or not to execute them. For example: I will put my arm out like this (point to Bob), and say “Votes for Bob, starting now.” I move my hand in a clockwise direction (demonstrate this) and if your hand is up when I get to you, that’s a vote, and if your hand is down, that’s not a vote.",
 "</p><p>Each day, you may vote for as few or as many players as you wish, and whoever has the most votes is executed. This player needs a vote tally of at least 50% of the living players or no execution occurs. On a tie, neither player is executed.",
 "</p><p>If you die, you are still a major part of the game. You still talk, and you still close your eyes during the night time. Most importantly, you still win or lose with your team. In fact, the game is usually decided by the votes and opinions of the dead players. When you die, you lose your character ability, you may no longer nominate, and you have only one vote for the rest of the game, so use it wisely.",
 "<br/><br/>",
 "</p>"
].join('\n');
