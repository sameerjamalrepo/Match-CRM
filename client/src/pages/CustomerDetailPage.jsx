import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { customersAPI } from '../services/api';

const CustomerDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [matchesLoading, setMatchesLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [notes, setNotes] = useState('');
  const [sendingMatch, setSendingMatch] = useState(null);

  useEffect(() => {
    fetchCustomer();
  }, [id]);

  const fetchCustomer = async () => {
    try {
      setLoading(true);
      const response = await customersAPI.getById(id);
      setCustomer(response.data);
      setNotes(response.data.notes || '');
    } catch (error) {
      console.error('Failed to fetch customer:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMatches = async () => {
    if (!id) return;
    try {
      setMatchesLoading(true);
      const response = await customersAPI.getMatches(id, 10);
      setMatches(response.data);
    } catch (error) {
      console.error('Failed to fetch matches:', error);
    } finally {
      setMatchesLoading(false);
    }
  };

  const handleSendMatch = async (suggestedId) => {
    try {
      setSendingMatch(suggestedId);
      const response = await customersAPI.sendMatch(id, suggestedId);
      alert('Match sent successfully!');
      setSendingMatch(null);
    } catch (error) {
      console.error('Failed to send match:', error);
      alert('Failed to send match');
    }
  };

  const handleSaveNotes = async () => {
    try {
      await customersAPI.updateNotes(id, notes);
      alert('Notes saved successfully!');
    } catch (error) {
      console.error('Failed to save notes:', error);
      alert('Failed to save notes');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading customer details...</p>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Customer not found</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const age = new Date().getFullYear() - new Date(customer.dateOfBirth).getFullYear();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="text-primary hover:underline font-semibold"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-2xl font-bold text-primary">
              {customer.firstName} {customer.lastName}
            </h1>
          </div>
          <span className={`badge ${customer.status === 'Active' ? 'badge-success' : customer.status === 'Matched' ? 'badge-danger' : 'badge-warning'}`}>
            {customer.status}
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar - Profile Photo & Quick Info */}
          <div className="lg:col-span-1">
            <div className="card">
              <img
                src={customer.photoUrl}
                alt={customer.firstName}
                className="w-full rounded-lg mb-4 h-64 object-cover"
              />
              <div className="space-y-3">
                <div>
                  <p className="text-gray-500 text-sm">Age</p>
                  <p className="text-xl font-bold text-gray-900">{age} years</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Gender</p>
                  <p className="text-lg font-semibold text-gray-900 capitalize">{customer.gender}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p className="text-lg font-semibold text-gray-900">{customer.city}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Verified</p>
                  <p className={`text-lg font-semibold ${customer.verified ? 'text-green-600' : 'text-gray-400'}`}>
                    {customer.verified ? '✓ Yes' : '✗ No'}
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setActiveTab('matches');
                      fetchMatches();
                    }}
                    className="w-full btn-primary"
                  >
                    Find Matches
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-4 mb-6 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('profile')}
                className={`pb-4 font-semibold transition-colors ${
                  activeTab === 'profile'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => {
                  setActiveTab('matches');
                  if (matches.length === 0) fetchMatches();
                }}
                className={`pb-4 font-semibold transition-colors ${
                  activeTab === 'matches'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Suggested Matches ({matches.length})
              </button>
              <button
                onClick={() => setActiveTab('notes')}
                className={`pb-4 font-semibold transition-colors ${
                  activeTab === 'notes'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Notes
              </button>
            </div>

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-500 text-sm">First Name</p>
                      <p className="font-semibold">{customer.firstName}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Last Name</p>
                      <p className="font-semibold">{customer.lastName}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Date of Birth</p>
                      <p className="font-semibold">{new Date(customer.dateOfBirth).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Height</p>
                      <p className="font-semibold">{customer.height} ft</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Country</p>
                      <p className="font-semibold">{customer.country}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Marital Status</p>
                      <p className="font-semibold">{customer.maritalStatus}</p>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-gray-500 text-sm">Email</p>
                      <p className="font-semibold">{customer.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Phone</p>
                      <p className="font-semibold">{customer.phone}</p>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Education</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-500 text-sm">College</p>
                      <p className="font-semibold">{customer.education.college}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Degree</p>
                      <p className="font-semibold">{customer.education.degree}</p>
                    </div>
                  </div>
                </div>

                {/* Career */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Career</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-500 text-sm">Company</p>
                      <p className="font-semibold">{customer.company}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Designation</p>
                      <p className="font-semibold">{customer.designation}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-gray-500 text-sm">Annual Income</p>
                      <p className="font-semibold">₹{customer.income.toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Personal Details */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Personal Preferences</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-500 text-sm">Religion</p>
                      <p className="font-semibold">{customer.religion}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Caste</p>
                      <p className="font-semibold">{customer.caste}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Want Kids?</p>
                      <p className="font-semibold">{customer.wantKids}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Open to Relocate?</p>
                      <p className="font-semibold">{customer.openToRelocate}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Open to Pets?</p>
                      <p className="font-semibold">{customer.openToPets}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Dietary Preference</p>
                      <p className="font-semibold">{customer.dietaryPreference}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-gray-500 text-sm">Languages</p>
                      <p className="font-semibold">{customer.languages.join(', ')}</p>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">About</h3>
                  <p className="text-gray-700">{customer.bio}</p>
                </div>
              </div>
            )}

            {/* Matches Tab */}
            {activeTab === 'matches' && (
              <div>
                {matchesLoading ? (
                  <div className="card text-center py-8">
                    <p className="text-gray-500">Loading matches...</p>
                  </div>
                ) : matches.length === 0 ? (
                  <div className="card text-center py-8">
                    <p className="text-gray-500">No matches found yet. Check back soon!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {matches.map((match) => (
                      <div key={match.suggestedId} className="match-card">
                        <div className="flex gap-4 mb-4">
                          <img
                            src={match.profile.photoUrl}
                            alt={match.profile.firstName}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-900">
                              {match.profile.firstName} {match.profile.lastName}
                            </h3>
                            <p className="text-gray-600">
                              {match.profile.age} years old • {match.profile.city}
                            </p>
                            <p className="text-sm text-gray-500">
                              {match.profile.designation} at {match.profile.company}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-24 bg-gray-200 rounded-full h-3">
                                <div
                                  className="bg-gradient-to-r from-green-400 to-primary h-3 rounded-full"
                                  style={{ width: `${match.score}%` }}
                                ></div>
                              </div>
                              <span className="font-bold text-primary">{match.score}%</span>
                            </div>
                            <p className="text-xs text-gray-500 font-semibold">Match Score</p>
                          </div>
                        </div>

                        {match.scoreReason && (
                          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded">
                            <p className="text-sm font-semibold text-green-800">{match.scoreReason}</p>
                          </div>
                        )}

                        {match.explanation && (
                          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
                            <p className="text-sm text-blue-900">{match.explanation}</p>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                          <div>
                            <p className="text-gray-500">Height</p>
                            <p className="font-semibold">{match.profile.height} ft</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Income</p>
                            <p className="font-semibold">₹{(match.profile.income / 100000).toFixed(0)}L</p>
                          </div>
                        </div>

                        {match.weights && (
                          <div className="mb-4 p-3 bg-gray-50 rounded border border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 mb-2">Compatibility Factors:</p>
                            <div className="grid grid-cols-3 gap-2 text-xs">
                              {Object.entries(match.weights).map(([key, value]) => (
                                <div key={key} className="text-center">
                                  <p className="text-gray-500 capitalize">{key}</p>
                                  <p className="font-bold text-primary">{value}%</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <button
                          onClick={() => handleSendMatch(match.suggestedId)}
                          disabled={sendingMatch === match.suggestedId}
                          className="w-full btn-primary disabled:opacity-50"
                        >
                          {sendingMatch === match.suggestedId ? 'Sending...' : '💌 Send Match'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Notes Tab */}
            {activeTab === 'notes' && (
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Meeting Notes</h3>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows="8"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  placeholder="Add notes from your conversations, preferences mentioned, etc."
                />
                <button
                  onClick={handleSaveNotes}
                  className="mt-4 btn-primary"
                >
                  Save Notes
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomerDetailPage;
