import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserManager from './features/UserManager';
import OrderManager from './features/OrderManager';
import ProductManager from './features/ProductManager';
import InvoiceManager from './features/InvoiceManager';
import TicketManager from './features/TicketManager';
import CommentManager from './features/CommentManager';
import TagManager from './features/TagManager';
import CategoryManager from './features/CategoryManager';
import ReviewManager from './features/ReviewManager';
import SettingManager from './features/SettingManager';
import ProfileManager from './features/ProfileManager';
import PostManager from './features/PostManager';
import ArticleManager from './features/ArticleManager';
import PageManager from './features/PageManager';
import EventManager from './features/EventManager';
import MessageManager from './features/MessageManager';
import NotificationManager from './features/NotificationManager';
import TransactionManager from './features/TransactionManager';
import AlertManager from './features/AlertManager';
import TaskManager from './features/TaskManager';
import ProjectManager from './features/ProjectManager';
import LogManager from './features/LogManager';
import MetricManager from './features/MetricManager';
import TenantManager from './features/TenantManager';
import RoleManager from './features/RoleManager';
import PermissionManager from './features/PermissionManager';
import SubscriptionManager from './features/SubscriptionManager';
import PaymentManager from './features/PaymentManager';
import DeviceManager from './features/DeviceManager';
import SessionManager from './features/SessionManager';
import ClientManager from './features/ClientManager';
import ContactManager from './features/ContactManager';
import AccountManager from './features/AccountManager';
import AddressManager from './features/AddressManager';
import LocationManager from './features/LocationManager';
import JobManager from './features/JobManager';
import QueueManager from './features/QueueManager';
import BannerManager from './features/BannerManager';
import CampaignManager from './features/CampaignManager';
import LeadManager from './features/LeadManager';
import OpportunityManager from './features/OpportunityManager';
import DealManager from './features/DealManager';
import NoteManager from './features/NoteManager';
import ActivityManager from './features/ActivityManager';
import GoalManager from './features/GoalManager';
import MilestoneManager from './features/MilestoneManager';
import CouponManager from './features/CouponManager';
import DiscountManager from './features/DiscountManager';
import RefundManager from './features/RefundManager';
import AssetManager from './features/AssetManager';
import FolderManager from './features/FolderManager';
import FileManager from './features/FileManager';
import ImageManager from './features/ImageManager';


function App() {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        <nav style={{ width: '250px', padding: '1rem', borderRight: '1px solid #ccc' }}>
          <h2>Navigation</h2>
          <ul>
            <li><Link to='/user'>User</Link></li>
            <li><Link to='/order'>Order</Link></li>
            <li><Link to='/product'>Product</Link></li>
            <li><Link to='/invoice'>Invoice</Link></li>
            <li><Link to='/ticket'>Ticket</Link></li>
            <li><Link to='/comment'>Comment</Link></li>
            <li><Link to='/tag'>Tag</Link></li>
            <li><Link to='/category'>Category</Link></li>
            <li><Link to='/review'>Review</Link></li>
            <li><Link to='/setting'>Setting</Link></li>
            <li><Link to='/profile'>Profile</Link></li>
            <li><Link to='/post'>Post</Link></li>
            <li><Link to='/article'>Article</Link></li>
            <li><Link to='/page'>Page</Link></li>
            <li><Link to='/event'>Event</Link></li>
            <li><Link to='/message'>Message</Link></li>
            <li><Link to='/notification'>Notification</Link></li>
            <li><Link to='/transaction'>Transaction</Link></li>
            <li><Link to='/alert'>Alert</Link></li>
            <li><Link to='/task'>Task</Link></li>
            <li><Link to='/project'>Project</Link></li>
            <li><Link to='/log'>Log</Link></li>
            <li><Link to='/metric'>Metric</Link></li>
            <li><Link to='/tenant'>Tenant</Link></li>
            <li><Link to='/role'>Role</Link></li>
            <li><Link to='/permission'>Permission</Link></li>
            <li><Link to='/subscription'>Subscription</Link></li>
            <li><Link to='/payment'>Payment</Link></li>
            <li><Link to='/device'>Device</Link></li>
            <li><Link to='/session'>Session</Link></li>
            <li><Link to='/client'>Client</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
            <li><Link to='/account'>Account</Link></li>
            <li><Link to='/address'>Address</Link></li>
            <li><Link to='/location'>Location</Link></li>
            <li><Link to='/job'>Job</Link></li>
            <li><Link to='/queue'>Queue</Link></li>
            <li><Link to='/banner'>Banner</Link></li>
            <li><Link to='/campaign'>Campaign</Link></li>
            <li><Link to='/lead'>Lead</Link></li>
            <li><Link to='/opportunity'>Opportunity</Link></li>
            <li><Link to='/deal'>Deal</Link></li>
            <li><Link to='/note'>Note</Link></li>
            <li><Link to='/activity'>Activity</Link></li>
            <li><Link to='/goal'>Goal</Link></li>
            <li><Link to='/milestone'>Milestone</Link></li>
            <li><Link to='/coupon'>Coupon</Link></li>
            <li><Link to='/discount'>Discount</Link></li>
            <li><Link to='/refund'>Refund</Link></li>
            <li><Link to='/asset'>Asset</Link></li>
            <li><Link to='/folder'>Folder</Link></li>
            <li><Link to='/file'>File</Link></li>
            <li><Link to='/image'>Image</Link></li>
          </ul>
        </nav>
        <main style={{ padding: '2rem', flex: 1 }}>
          <Routes>
           <Route path='/' element={<h1>Select a model from the sidebar</h1>} />
          <Route path='/user' element={<UserManager />} />
          <Route path='/order' element={<OrderManager />} />
          <Route path='/product' element={<ProductManager />} />
          <Route path='/invoice' element={<InvoiceManager />} />
          <Route path='/ticket' element={<TicketManager />} />
          <Route path='/comment' element={<CommentManager />} />
          <Route path='/tag' element={<TagManager />} />
          <Route path='/category' element={<CategoryManager />} />
          <Route path='/review' element={<ReviewManager />} />
          <Route path='/setting' element={<SettingManager />} />
          <Route path='/profile' element={<ProfileManager />} />
          <Route path='/post' element={<PostManager />} />
          <Route path='/article' element={<ArticleManager />} />
          <Route path='/page' element={<PageManager />} />
          <Route path='/event' element={<EventManager />} />
          <Route path='/message' element={<MessageManager />} />
          <Route path='/notification' element={<NotificationManager />} />
          <Route path='/transaction' element={<TransactionManager />} />
          <Route path='/alert' element={<AlertManager />} />
          <Route path='/task' element={<TaskManager />} />
          <Route path='/project' element={<ProjectManager />} />
          <Route path='/log' element={<LogManager />} />
          <Route path='/metric' element={<MetricManager />} />
          <Route path='/tenant' element={<TenantManager />} />
          <Route path='/role' element={<RoleManager />} />
          <Route path='/permission' element={<PermissionManager />} />
          <Route path='/subscription' element={<SubscriptionManager />} />
          <Route path='/payment' element={<PaymentManager />} />
          <Route path='/device' element={<DeviceManager />} />
          <Route path='/session' element={<SessionManager />} />
          <Route path='/client' element={<ClientManager />} />
          <Route path='/contact' element={<ContactManager />} />
          <Route path='/account' element={<AccountManager />} />
          <Route path='/address' element={<AddressManager />} />
          <Route path='/location' element={<LocationManager />} />
          <Route path='/job' element={<JobManager />} />
          <Route path='/queue' element={<QueueManager />} />
          <Route path='/banner' element={<BannerManager />} />
          <Route path='/campaign' element={<CampaignManager />} />
          <Route path='/lead' element={<LeadManager />} />
          <Route path='/opportunity' element={<OpportunityManager />} />
          <Route path='/deal' element={<DealManager />} />
          <Route path='/note' element={<NoteManager />} />
          <Route path='/activity' element={<ActivityManager />} />
          <Route path='/goal' element={<GoalManager />} />
          <Route path='/milestone' element={<MilestoneManager />} />
          <Route path='/coupon' element={<CouponManager />} />
          <Route path='/discount' element={<DiscountManager />} />
          <Route path='/refund' element={<RefundManager />} />
          <Route path='/asset' element={<AssetManager />} />
          <Route path='/folder' element={<FolderManager />} />
          <Route path='/file' element={<FileManager />} />
          <Route path='/image' element={<ImageManager />} />

          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
