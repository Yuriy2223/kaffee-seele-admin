import { Card, CardContent, CardHeader, Typography } from '@mui/material';
import { Title, useGetList } from 'react-admin';
import RateReviewIcon from '@mui/icons-material/RateReview';
import PublicIcon from '@mui/icons-material/Public';
import EventIcon from '@mui/icons-material/Event';
import PanToolAltIcon from '@mui/icons-material/PanToolAlt';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import CakeIcon from '@mui/icons-material/Cake';
import QuizIcon from '@mui/icons-material/Quiz';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import UsersIcon from '@mui/icons-material/Groups';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import InfoIcon from '@mui/icons-material/Info';
import ImageIcon from '@mui/icons-material/Image';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';

const StatCard = ({ title, icon, resource }: { title: string; icon: React.ReactNode; resource: string }) => {
    const { total, isLoading } = useGetList(resource, {
        pagination: { page: 1, perPage: 1 },
    });

    return (
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 1 }}>
            <CardHeader
                title={<Typography variant="h6">{title}</Typography>}
                avatar={icon}
            />
            <CardContent>
                <Typography variant="h4" color="primary">
                    {isLoading ? '...' : total ?? 0}
                </Typography>
            </CardContent>
        </Card>
    );
};

const ReviewStatCard = () => {
    const { data, isLoading, total } = useGetList('reviews', {
        pagination: { page: 1, perPage: 1000 },
    });

    const averageRating = data && data.length > 0
        ? (data.reduce((sum, review) => sum + (review.rating || 0), 0) / data.length).toFixed(1)
        : '0.0';

    return (
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 1 }}>
            <CardHeader
                title={<Typography variant="h6">Reviews Rating</Typography>}
                avatar={<RateReviewIcon color="success" />}
            />
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Typography variant="h4" color="primary">
                    {isLoading ? '...' : `${averageRating} ★`}
                </Typography>
                <Typography variant="h6" sx={{ color: 'white', opacity: 0.9 }}>
                    / {total ?? 0} reviews
                </Typography>
            </CardContent>
        </Card>
    );
};

const Dashboard = () => (
    <Card sx={{ mt: 2, p: 2, background: 'transparent', boxShadow: 'none' }}>
        <Title title="Kaffee Seele - Admin Dashboard" />
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
            Dashboard Overview
        </Typography>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div className="h-full">
                <ReviewStatCard />
            </div>
            <div className="h-full">
                <StatCard title="Contact Requests" icon={<MailOutlineIcon color="error" />} resource="contact-requests" />
            </div>
            
            <div className="h-full">
                <StatCard title="Coffee Origins" icon={<PublicIcon color="info" />} resource="coffee-origins" />
            </div>
            <div className="h-full">
                <StatCard title="Events" icon={<EventIcon color="warning" />} resource="events" />
            </div>
            <div className="h-full">
                <StatCard title="Barista Recommends" icon={<PanToolAltIcon sx={{ color: '#d81b60' }} />} resource="barista-recommendations" />
            </div>
            
            <div className="h-full">
                <StatCard title="Coffee Menu" icon={<LocalCafeIcon sx={{ color: '#8d6e63' }} />} resource="coffee-menu" />
            </div>
            <div className="h-full">
                <StatCard title="Dessert Menu" icon={<CakeIcon sx={{ color: '#ec407a' }} />} resource="dessert-menu" />
            </div>
            <div className="h-full">
                <StatCard title="Quiz Submissions" icon={<QuizIcon sx={{ color: '#ab47bc' }} />} resource="quiz" />
            </div>
            <div className="h-full">
                <StatCard title="Team Members" icon={<UsersIcon sx={{ color: '#00bcd4' }} />} resource="team-members" />
            </div>
            <div className="h-full">
                <StatCard title="Hero Section" icon={<SettingsSuggestIcon sx={{ color: '#ff9800' }} />} resource="hero" />
            </div>
            <div className="h-full">
                <StatCard title="About Section" icon={<InfoIcon sx={{ color: '#689f38' }} />} resource="about" />
            </div>
            <div className="h-full">
                <StatCard title="Gallery" icon={<ImageIcon sx={{ color: '#5c6bc0' }} />} resource="gallery" />
            </div>
            <div className="h-full">
                <StatCard title="Contacts" icon={<ContactPhoneIcon sx={{ color: '#009688' }} />} resource="contacts" />
            </div>
        </div>
    </Card>
);

export default Dashboard;
