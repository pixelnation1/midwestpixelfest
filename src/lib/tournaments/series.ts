import type {TournamentPublic} from "./model";

export const series = [
 ["pixel-cup","Pixel Cup","Arcade, racing and precision","Three challenges across two days. Rank separately by arcade points, fastest lap and targets hit. Fewer misses break equal target counts. Add the three places. Lowest total leads. The best four return with a clean slate for the final.","multi_skill"],
 ["smash","Super Smash Bros. Ultimate","Head-to-head","One player per side. Three stocks, seven minutes, no items or hazards. Best of three games. At time, more stocks wins, then lower damage. Resolve exact ties with a one-stock replay. The winner advances.","single_elimination"],
 ["pokemon","Pokémon TCG","Trading cards","Bring a 60-card Standard deck and damage counters. One game per match. Saturday play narrows the field to two for Sunday. The judge checks deck eligibility and resolves unfinished matches under the announced event rules.","single_elimination"],
 ["retro","Retro score chase","Arcade","Start from the same settings. One practice minute, then one three-minute attempt. Stop at game over or the buzzer. Highest score wins. Replay tied podium places for 60 seconds.","score_attack"],
 ["commander","Magic Commander","Multiplayer cards","Bring a legal 100-card Commander deck including your commander. Four-player pods start at 40 life. Play two timed rounds with new opponents where possible. Record a win only for the last remaining player. Unfinished pods draw. No elimination.","pods"],
 ["kart","Mario Kart 8 Deluxe","Local racing","Two racers, 150cc, normal items, no CPU drivers. Use the same three courses for each match in a round. First to two race wins advances. Replay a race interrupted by verified equipment failure.","single_elimination"],
] as const;
export type SeriesId=typeof series[number][0];
export const commonRules="One entry per person per event. An adult must submit requests and confirm permission for minors. Bring your reference to check-in 15 minutes before play. Unclaimed places may pass to the waitlist at start time. Ask a judge before restarting a game or leaving the table. Raise scoring disputes before the next round. Follow the festival conduct policy.";
// Release only after verifying operator, schedule, permission, capacity and awards.
// An absent key never creates a listing or accepts a registration.
type Release=Pick<TournamentPublic,"event_date"|"start_time"|"capacity"|"location_notes"|"prize_notes"|"registration_open"|"registration_deadline"|"registeredCount"|"waitlistCount"|"entry_fee_cents"|"fee_notes"|"status"|"age_policy"> & {instructions:string;game_title:string};
export function listings(approved:Partial<Record<SeriesId,Release>>):TournamentPublic[]{
 return series.flatMap(([slug,title,description,rules,format],i)=>{
  const release=approved[slug];
  if(!release)return [];
  return [{id:"df8ac94c-3e67-419b-b85f-ef5978e2040"+i,slug,title,description,
   rules:[commonRules,rules,release.instructions].join("\n\n"),format,
   category:slug==="pokemon"||slug==="commander"?"trading_cards":"video_games",
   platform:"",entry_type:"individual" as const,team_size:1,is_published:true,
   waitlist_enabled:true,bracket_published:false,matches:[],standings:[],...release}];
 });
}
