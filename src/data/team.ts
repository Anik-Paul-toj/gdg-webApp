import HimaPic from "../assets/hima.jpg";
import SujithPic from "../assets/sujith.jpg";
import VarunPic from "../assets/varun.jpeg";
import GaneshPic from "../assets/ganesh.jpeg";
import DurgeshPic from "../assets/durgesh.jpeg";
import NikhilPic from "../assets/nikhil.jpeg";
import SowmyaPic from "../assets/sowmya.jpg";
import KoushikPic from "../assets/koushik.jpeg";
import SidharthPic from "../assets/sidharth.jpeg";
import RagavendraPic from "../assets/raghavendra.jpeg";
import AshrithPic from "../assets/ashrith.jpg";
import TejeshPic from "../assets/tejesh.jpg";
import ShirinPic from "../assets/shirin.jpeg";
import GiriPic from "../assets/giri.jpg";
import VarshithaPic from "../assets/varshitha.jpg";
import VivekPic from "../assets/vivek.jpg";
import ThanushaPic from "../assets/thanusha.jpg";

export interface TeamMemberData {
  MemberName: string;
  Role: string;
  Image: any;
  GithubLink: string;
  LinkedinLink: string;
  isCore?: boolean;
}

export const teamMembers: TeamMemberData[] = [
  // Core Team - 7 members
  {
    MemberName: "Protyoy Bhandary",
    Role: "GDG OnCampus Organizer",
    Image: HimaPic,
    GithubLink: "https://github.com/himavarshini28",
    LinkedinLink: "https://www.linkedin.com/in/himavarshini-mahapatruni-285121269/",
    isCore: true,
  },
  {
    MemberName: "Anik Paul",
    Role: "Tech Lead",
    Image: VarunPic,
    GithubLink: "https://github.com/Padala-Varun",
    LinkedinLink: "https://www.linkedin.com/in/padala-venkata-sai-varun-kumar-37b844291/",
    isCore: true,
  },
  {
    MemberName: "Aniket De",
    Role: "Marketing Lead",
    Image: SujithPic,
    GithubLink: "https://github.com/Sujith-Srikar",
    LinkedinLink: "https://www.linkedin.com/in/sujith-srikar/",
    isCore: true,
  },
  {
    MemberName: "Sneha Patra",
    Role: "Management Lead",
    Image: GiriPic,
    GithubLink: "https://github.com/girikrishnajetti",
    LinkedinLink: "https://www.linkedin.com/in/giri-krishna-365ab9271",
    isCore: true,
  },
  {
    MemberName: "Parthita Chattopadhyay",
    Role: "AI/ML Lead",
    Image: KoushikPic,
    GithubLink: "https://github.com/kskkoushik",
    LinkedinLink: "https://www.linkedin.com/in/kskkoushik135/",
    isCore: true,
  },
  {
    MemberName: "Debopriya Mullick",
    Role: "Design Lead",
    Image: AshrithPic,
    GithubLink: "https://github.com/ashrith24",
    LinkedinLink: "https://www.linkedin.com/in/srinivasa-ashrith-b-20388826b",
    isCore: true,
  },
  {
    MemberName: "Saikat Mondal",
    Role: "Cloud Lead",
    Image: RagavendraPic,
    GithubLink: "https://github.com/Raghava1329",
    LinkedinLink: "https://www.linkedin.com/in/avula-ragavendra-ba1276266",
    isCore: true,
  },
  // Junior Members
  {
    MemberName: "Sri Ganesh",
    Role: "CP / DSA Lead",
    Image: GaneshPic,
    GithubLink: "https://github.com/sri-ganeshk",
    LinkedinLink: "https://www.linkedin.com/in/sri-ganesh-k-5706ab269/",
    isCore: false,
  },
  {
    MemberName: "Durgesh",
    Role: "CP / DSA Lead",
    Image: DurgeshPic,
    GithubLink: "https://github.com/bot-durgesh",
    LinkedinLink: "https://www.linkedin.com/in/ankoji-durgesh-877a032a1/",
    isCore: false,
  },
  {
    MemberName: "Guru Nikhil",
    Role: "Web Development Lead",
    Image: NikhilPic,
    GithubLink: "https://github.com/MGuruNikhil",
    LinkedinLink: "https://www.linkedin.com/in/gurunikhilm/",
    isCore: false,
  },
  {
    MemberName: "Sowmya",
    Role: "Web Development Lead",
    Image: SowmyaPic,
    GithubLink: "https://github.com/m-sowmya7",
    LinkedinLink: "https://www.linkedin.com/in/sowmya-musti-531715257/",
    isCore: false,
  },
  {
    MemberName: "Sidharth",
    Role: "Android Lead",
    Image: SidharthPic,
    GithubLink: "https://github.com/elitedeveloper05",
    LinkedinLink: "https://www.linkedin.com/in/elitedeveloper05",
    isCore: false,
  },
  {
    MemberName: "Tejesh",
    Role: "Graphic Design Lead",
    Image: TejeshPic,
    GithubLink: "https://github.com/tejesh2709",
    LinkedinLink: "https://www.linkedin.com/in/mylapalli-tejesh-b1a174270",
    isCore: false,
  },
  {
    MemberName: "Shirin",
    Role: "Video Editing Lead",
    Image: ShirinPic,
    GithubLink: "https://github.com/SHIRIN-WAFIQAH-M4",
    LinkedinLink: "https://www.linkedin.com/in/shirin-wafiqah-563a8a292",
    isCore: false,
  },
  {
    MemberName: "Varshitha",
    Role: "Event Management Lead",
    Image: VarshithaPic,
    GithubLink: "https://github.com/varshithalalam",
    LinkedinLink: "https://www.linkedin.com/in/varshitha-lalam-784533270",
    isCore: false,
  },
  {
    MemberName: "Vivek Vardhan",
    Role: "Content Writing Lead",
    Image: VivekPic,
    GithubLink: "https://github.com/vivek-310",
    LinkedinLink: "https://www.linkedin.com/in/vivek-vardhan-chinni-418843268/",
    isCore: false,
  },
  {
    MemberName: "Thanusha",
    Role: "Content Writing Lead",
    Image: ThanushaPic,
    GithubLink: "https://github.com/thanusha-korada",
    LinkedinLink: "https://www.linkedin.com/in/thanusha-korada-55b2642b2",
    isCore: false,
  },
];

export const coreTeamMembers = teamMembers.filter(member => member.isCore);
export const juniorTeamMembers = teamMembers.filter(member => !member.isCore);
