import PodcastDetailsCard from '../../components/podcastDetailsCard/PodcastDetailsCard.component';

const podcastDetails = {
  image:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpmMDtXilO3lMNueMojjKQSl3sOilOIRyYRQKvlZKUJw&s=10',

  title: 'Song Exploder',
  author: 'Song Exploder',
  description:
    'A podcast where musicians take apart their songs, and piece by piece, tell the story of how they were made.',
};

const PodcastDetailView = () => {
  return (
    <section aria-labelledby="podcast-section-title">
      <h2 id="podcast-section-title" className="sr-only">
        Podcast Details
      </h2>
      <PodcastDetailsCard
        image={podcastDetails.image}
        title={podcastDetails.title}
        author={podcastDetails.author}
        description={podcastDetails.description}
      />
    </section>
  );
};

export default PodcastDetailView;
