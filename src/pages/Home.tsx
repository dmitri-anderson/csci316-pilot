import { useState } from 'react';
import { Navigation, ArticleCard, IssueSection } from '../components';
import type { User, Article, Issue } from '../types';
import './Home.css';

// Mock data - replace with API calls later
const mockUser: User = {
  id: '1',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  avatarUrl: null,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

const mockAuthor = {
  id: '2',
  firstName: 'Jane',
  lastName: 'Smith',
  avatarUrl: null,
};

const mockRecentArticles: Article[] = [
  {
    id: '1',
    title: 'Breaking: Major Technology Breakthrough Announced',
    body: 'Scientists have made a groundbreaking discovery in quantum computing that could revolutionize the tech industry. The new development promises to solve complex problems that were previously thought to be unsolvable with current technology. Researchers say this could lead to advances in medicine, climate modeling, and artificial intelligence.',
    imageUrl: 'https://picsum.photos/seed/tech/800/400',
    author: mockAuthor,
    publishedAt: '2024-12-09T10:00:00Z',
    issueId: null,
  },
  {
    id: '2',
    title: 'Local Community Garden Wins National Award',
    body: 'The downtown community garden has been recognized for its outstanding contribution to urban sustainability and community building.',
    imageUrl: 'https://picsum.photos/seed/garden/400/300',
    author: { ...mockAuthor, firstName: 'Mike', lastName: 'Johnson' },
    publishedAt: '2024-12-08T15:30:00Z',
    issueId: null,
  },
  {
    id: '3',
    title: 'New Restaurant Opens Downtown',
    body: 'A new farm-to-table restaurant is bringing fresh, locally-sourced cuisine to the heart of the city.',
    imageUrl: 'https://picsum.photos/seed/food/400/300',
    author: mockAuthor,
    publishedAt: '2024-12-08T12:00:00Z',
    issueId: null,
  },
  {
    id: '4',
    title: 'City Council Approves New Park Project',
    body: 'The long-awaited riverside park project has finally received approval, with construction set to begin next spring.',
    imageUrl: 'https://picsum.photos/seed/park/400/300',
    author: { ...mockAuthor, firstName: 'Sarah', lastName: 'Wilson' },
    publishedAt: '2024-12-07T09:00:00Z',
    issueId: null,
  },
  {
    id: '5',
    title: 'Annual Arts Festival Returns Next Month',
    body: 'The beloved arts festival is back with over 100 artists and performers scheduled to participate.',
    imageUrl: 'https://picsum.photos/seed/art/400/300',
    author: mockAuthor,
    publishedAt: '2024-12-06T14:00:00Z',
    issueId: null,
  },
];

const mockIssues: Issue[] = [
  {
    id: 'issue-1',
    name: 'Issue #1 - Winter Edition',
    description: 'Highlights from December 2024',
    publishedAt: '2024-12-01T00:00:00Z',
    articles: [
      {
        id: '101',
        title: 'Winter Weather Preparedness Guide',
        body: 'Essential tips and tricks to stay safe and warm during the cold months ahead.',
        imageUrl: 'https://picsum.photos/seed/winter/400/300',
        author: mockAuthor,
        publishedAt: '2024-12-01T10:00:00Z',
        issueId: 'issue-1',
      },
      {
        id: '102',
        title: 'Holiday Events Calendar',
        body: 'A comprehensive guide to all the festive events happening in your area this season.',
        imageUrl: 'https://picsum.photos/seed/holiday/400/300',
        author: { ...mockAuthor, firstName: 'Emily', lastName: 'Brown' },
        publishedAt: '2024-12-01T10:00:00Z',
        issueId: 'issue-1',
      },
      {
        id: '103',
        title: 'Best Local Gift Ideas',
        body: 'Support local businesses with these unique gift recommendations for everyone on your list.',
        imageUrl: 'https://picsum.photos/seed/gifts/400/300',
        author: mockAuthor,
        publishedAt: '2024-12-01T10:00:00Z',
        issueId: 'issue-1',
      },
      {
        id: '104',
        title: 'Year in Review: Top Stories',
        body: 'Looking back at the most impactful stories that shaped our community this year.',
        imageUrl: 'https://picsum.photos/seed/review/400/300',
        author: { ...mockAuthor, firstName: 'Tom', lastName: 'Davis' },
        publishedAt: '2024-12-01T10:00:00Z',
        issueId: 'issue-1',
      },
      {
        id: '105',
        title: 'Winter Sports Preview',
        body: 'Get ready for the ski season with our comprehensive guide to local slopes and events.',
        imageUrl: 'https://picsum.photos/seed/ski/400/300',
        author: mockAuthor,
        publishedAt: '2024-12-01T10:00:00Z',
        issueId: 'issue-1',
      },
    ],
  },
  {
    id: 'issue-2',
    name: 'Issue #2 - Fall Collection',
    description: 'Autumn stories and seasonal updates',
    publishedAt: '2024-11-01T00:00:00Z',
    articles: [
      {
        id: '201',
        title: 'Fall Foliage: Best Viewing Spots',
        body: 'Discover the most scenic locations to enjoy the autumn colors in our region.',
        imageUrl: 'https://picsum.photos/seed/fall/400/300',
        author: mockAuthor,
        publishedAt: '2024-11-01T10:00:00Z',
        issueId: 'issue-2',
      },
      {
        id: '202',
        title: 'Harvest Festival Highlights',
        body: 'Recap of this year\'s harvest festival featuring local farmers and artisans.',
        imageUrl: 'https://picsum.photos/seed/harvest/400/300',
        author: { ...mockAuthor, firstName: 'Lisa', lastName: 'Garcia' },
        publishedAt: '2024-11-01T10:00:00Z',
        issueId: 'issue-2',
      },
      {
        id: '203',
        title: 'School Sports Season Wrap-Up',
        body: 'Celebrating the achievements of local student athletes this fall season.',
        imageUrl: 'https://picsum.photos/seed/sports/400/300',
        author: mockAuthor,
        publishedAt: '2024-11-01T10:00:00Z',
        issueId: 'issue-2',
      },
      {
        id: '204',
        title: 'Autumn Recipes from Local Chefs',
        body: 'Delicious seasonal recipes featuring pumpkin, apples, and warming spices.',
        imageUrl: 'https://picsum.photos/seed/recipes/400/300',
        author: { ...mockAuthor, firstName: 'Chef', lastName: 'Martinez' },
        publishedAt: '2024-11-01T10:00:00Z',
        issueId: 'issue-2',
      },
    ],
  },
];

export default function Home() {
  const [user, setUser] = useState<User | null>(mockUser);

  const handleLogout = () => {
    setUser(null);
    console.log('User logged out');
    // TODO: Implement actual logout logic
  };

  const featuredArticle = mockRecentArticles[0];
  const recentArticles = mockRecentArticles.slice(1);

  return (
    <div className="home">
      <main className="home__main">
        <div className="home__content">
          <section className="home__recent">
            <h2 className="home__section-title">Recent Articles</h2>
            
            {/* Featured article - larger */}
            <div className="home__featured">
              <ArticleCard article={featuredArticle} featured />
            </div>
            
            {/* Grid of recent articles */}
            <div className="home__articles-grid">
              {recentArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </section>

          {/* Issues section */}
          <section className="home__issues">
            <h2 className="home__section-title">Issues</h2>
            {mockIssues.map((issue) => (
              <IssueSection key={issue.id} issue={issue} />
            ))}
          </section>
        </div>
      </main>
      <Navigation user={user} onLogout={handleLogout} />
    </div>
  );
}
