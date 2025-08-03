import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import axios from 'axios';

const DiabetesDiagnosis = () => {
  const [formData, setFormData] = useState({
    BMI: '',
    BloodPressure: ''
  });
  const [diagnosis, setDiagnosis] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    setDiagnosis('');

    try {
      if (!formData.BMI || !formData.BloodPressure) {
        throw new Error('Please fill in both BMI and Blood Pressure');
      }

      const payload = {
        BMI: parseFloat(formData.BMI),
        BloodPressure: parseFloat(formData.BloodPressure)
      };

      const response = await axios.post('https://richkyalo.pythonanywhere.com/predict', payload);
      setDiagnosis(response.data.explanation || JSON.stringify(response.data, null, 2));
    } catch (err) {
      setError(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ BMI: '', BloodPressure: '' });
    setDiagnosis('');
    setError('');
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  const getBloodPressureCategory = (bp) => {
    if (bp < 80) return 'Normal';
    if (bp < 90) return 'High Normal';
    return 'High';
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h2 className="card-title mb-0 text-center">
                <i className="fas fa-stethoscope me-2"></i>
                Diabetes Diagnosis (Metrics Only)
              </h2>
            </div>

            <div className="card-body">
              <div className="alert alert-warning" role="alert">
                <strong>⚠️ Medical Disclaimer:</strong> This tool is for educational purposes only.
                Always consult with healthcare professionals for proper medical diagnosis and treatment.
              </div>

              {/* BMI and Blood Pressure Inputs */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="BMI" className="form-label">
                    <i className="fas fa-weight me-2"></i>BMI (Body Mass Index)
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="BMI"
                    name="BMI"
                    value={formData.BMI}
                    onChange={handleInputChange}
                    placeholder="Enter your BMI (e.g., 25.5)"
                    step="0.1"
                    min="10"
                    max="50"
                  />
                  {formData.BMI && (
                    <small className="form-text text-muted">
                      Category: <strong>{getBMICategory(parseFloat(formData.BMI))}</strong>
                    </small>
                  )}
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="BloodPressure" className="form-label">
                    <i className="fas fa-heartbeat me-2"></i>Blood Pressure (Diastolic)
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="BloodPressure"
                    name="BloodPressure"
                    value={formData.BloodPressure}
                    onChange={handleInputChange}
                    placeholder="Enter diastolic BP (e.g., 70)"
                    min="40"
                    max="120"
                  />
                  {formData.BloodPressure && (
                    <small className="form-text text-muted">
                      Category: <strong>{getBloodPressureCategory(parseFloat(formData.BloodPressure))}</strong>
                    </small>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-grid gap-2 d-md-flex justify-content-md-center mt-4">
                <button
                  type="button"
                  className="btn btn-primary btn-lg me-md-2"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-search me-2"></i>
                      Get Diagnosis
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary btn-lg"
                  onClick={resetForm}
                  disabled={loading}
                >
                  <i className="fas fa-refresh me-2"></i>
                  Reset
                </button>
              </div>

              {/* Error Display */}
              {error && (
                <div className="alert alert-danger mt-4" role="alert">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}

              {/* Diagnosis Result */}
              {diagnosis && (
                <div className="alert alert-info mt-4" role="alert">
                  <h5 className="alert-heading">
                    <i className="fas fa-clipboard-check me-2"></i>
                    Diagnosis Result
                  </h5>
                  <p className="mb-0">{diagnosis}</p>
                </div>
              )}
            </div>

            <div className="card-footer text-muted text-center">
              <small>
                <i className="fas fa-info-circle me-1"></i>
                This expert system provides preliminary assessments only.
                Consult healthcare professionals for accurate diagnosis.
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiabetesDiagnosis;
