'use client';

import { Admin, Resource, ListGuesser, EditGuesser } from 'react-admin';
import { authProvider } from '@/providers/authProvider';
import { dataProvider } from '@/providers/dataProvider';

import { ReviewList, ReviewEdit, ReviewCreate } from '@/components/resources/Reviews';
import { CoffeeOriginList, CoffeeOriginEdit, CoffeeOriginCreate } from '@/components/resources/CoffeeOrigins';
import { EventList, EventEdit, EventCreate } from '@/components/resources/Events';
import { BaristaRecommendList, BaristaRecommendEdit, BaristaRecommendCreate } from '@/components/resources/BaristaRecommendations';
import { CoffeeMenuList, CoffeeMenuEdit, CoffeeMenuCreate } from '@/components/resources/CoffeeMenu';
import { DessertMenuList, DessertMenuEdit, DessertMenuCreate } from '@/components/resources/DessertMenu';
import { QuizList, QuizEdit, QuizCreate } from '@/components/resources/Quiz';
import { ContactRequestList, ContactRequestEdit, ContactRequestCreate } from '@/components/resources/ContactRequests';
import { TeamMemberList, TeamMemberEdit, TeamMemberCreate } from '@/components/resources/TeamMembers';
import { HeroList, HeroEdit, HeroCreate } from '@/components/resources/Hero';
import { AboutList, AboutEdit, AboutCreate } from '@/components/resources/About';
import { GalleryList, GalleryEdit, GalleryCreate } from '@/components/resources/Gallery';
import { ContactsList, ContactsEdit, ContactsCreate } from '@/components/resources/Contacts';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import InfoIcon from '@mui/icons-material/Info';
import Image from '@mui/icons-material/Image';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import Dashboard from '@/components/Dashboard';
import RateReviewIcon from '@mui/icons-material/RateReview';
import PublicIcon from '@mui/icons-material/Public';
import EventIcon from '@mui/icons-material/Event';
import PanToolAltIcon from '@mui/icons-material/PanToolAlt';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import CakeIcon from '@mui/icons-material/Cake';
import QuizIcon from '@mui/icons-material/Quiz';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import GroupsIcon from '@mui/icons-material/Groups';

const AdminApp = () => (
  <Admin 
    authProvider={authProvider} 
    dataProvider={dataProvider}
    dashboard={Dashboard}
  >

    <Resource name="hero" list={HeroList} edit={HeroEdit} create={HeroCreate} icon={SettingsSuggestIcon} options={{ label: 'Головна' }} />
    <Resource name="about" list={AboutList} edit={AboutEdit} create={AboutCreate} icon={InfoIcon} options={{ label: 'Про нас' }} />
    <Resource name="gallery" list={GalleryList} edit={GalleryEdit} create={GalleryCreate} icon={Image} options={{ label: 'Галерея' }} />
    <Resource name="contacts" list={ContactsList} edit={ContactsEdit} create={ContactsCreate} icon={ContactPhoneIcon} options={{ label: 'Контакти' }} />

    <Resource name="reviews" list={ReviewList} edit={ReviewEdit} create={ReviewCreate} icon={RateReviewIcon} options={{ label: 'Відгуки' }} />
    <Resource name="coffee-origins" list={CoffeeOriginList} edit={CoffeeOriginEdit} create={CoffeeOriginCreate} icon={PublicIcon} options={{ label: 'Походження' }} />
    <Resource name="events" list={EventList} edit={EventEdit} create={EventCreate} icon={EventIcon} options={{ label: 'Події' }} />
    <Resource name="barista-recommendations" list={BaristaRecommendList} edit={BaristaRecommendEdit} create={BaristaRecommendCreate} icon={PanToolAltIcon} options={{ label: 'Рекомендації' }} />
    <Resource name="coffee-menu" list={CoffeeMenuList} edit={CoffeeMenuEdit} create={CoffeeMenuCreate} icon={LocalCafeIcon} options={{ label: 'Кавове меню' }} />
    <Resource name="dessert-menu" list={DessertMenuList} edit={DessertMenuEdit} create={DessertMenuCreate} icon={CakeIcon} options={{ label: 'Десерти' }} />
    <Resource name="quiz" list={QuizList} edit={QuizEdit} create={QuizCreate} icon={QuizIcon} options={{ label: 'Квіз' }} />
    <Resource name="contact-requests" list={ContactRequestList} edit={ContactRequestEdit} create={ContactRequestCreate} icon={MailOutlineIcon} options={{ label: 'Звернення' }} />
    <Resource name="team-members" list={TeamMemberList} edit={TeamMemberEdit} create={TeamMemberCreate} icon={GroupsIcon} options={{ label: 'Команда' }} />
  </Admin>
);

export default AdminApp;
