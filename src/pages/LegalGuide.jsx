import { useState, useEffect } from 'react';
import SEO from '../components/common/SEO';
import { apiService } from '../services/api';
import { BookOpen, Clock, Tag } from 'lucide-react';

const LegalGuide = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const res = await apiService.getLegalArticles();
      setArticles(res.data);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Legal Guide & Learning Hub | StamPaper"
        description="Learn about stamp papers, legal documents, and Indian documentation requirements. Expert guides, tips, and resources for legal compliance."
        keywords="legal guide, stamp paper guide, legal documents India, documentation tips"
      />

      <section className="bg-primary-900 text-white py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Legal Guide & Learning Hub</h1>
          <p className="text-primary-200 max-w-2xl">
            Expert guides and resources to help you navigate legal documentation in India.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-custom">
          {loading ? (
            <div className="text-center py-12">Loading articles...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <article key={article.id} className="card overflow-hidden group cursor-pointer">
                  <div className="h-48 bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
                    <BookOpen className="w-16 h-16 text-primary-200" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Tag className="w-4 h-4" />
                        {article.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-primary-900 mb-3 group-hover:text-primary-600 transition">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{article.excerpt}</p>
                    <button className="text-primary-600 hover:text-primary-700 font-semibold">
                      Read More →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default LegalGuide;