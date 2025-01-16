import React, { useEffect, useState } from "react";
import InvoiceService from "./../../hooks/Services/InvoiceService";
import studentServices from "./../../hooks/Services/StudentService";
import paymentService from "./../../hooks/Services/PaymentService";
import logo from "./../../assets/horizon_logo.jpg";
import html2pdf from "html2pdf.js";
import Modal from "react-modal";
import { FaEdit, FaPlus } from "react-icons/fa";
import { useParams } from "react-router-dom";

Modal.setAppElement("#root"); // Ajout pour des raisons d'accessibilité

const ViewInvoice = () => {
  const { invoiceId } = useParams();
  const [factureInfo, setFactureInfo] = useState(null);
  const [formationInfo, setFormationInfo] = useState(null);
  const [paymentInfo, setPaymentInfo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isModalOpen, setModalOpen] = useState(false);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [Type_invoice, setType_invoice] = useState("");
  const [Remise, setRemise] = useState("");
  const [Mt_payé, setMt_payé] = useState("");
  const [Pay_methode, setPay_methode] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [remainingBalance, setRemainingBalance] = useState(0);

  useEffect(() => {
    setCurrentDate(new Date());
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await InvoiceService.getInvoiceWithStudentInfo(invoiceId);
        setFactureInfo(data);
      } catch (error) {
        console.error("Error fetching invoice:", error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    setCurrentDate(new Date());
  }, [invoiceId]);

  useEffect(() => {
    if (factureInfo) {
      const fetchDataFormation = async () => {
        try {
          const data = await studentServices.getFormationByStudentId(
            factureInfo.invoice.studentId
          );
          setFormationInfo(data);
        } catch (error) {
          console.error("Error fetching formation:", error);
          setError(error);
        }
      };

      const fetchDataPayment = async () => {
        try {
          const data = await paymentService.getPaymentsByStudentId(
            factureInfo.invoice.studentId
          );
          setPaymentInfo(data);
        } catch (error) {
          console.error("Error fetching payments:", error);
          setError(error);
        }
      };

      fetchDataFormation();
      fetchDataPayment();
    }
  }, [factureInfo]);

  const formatDate = (date) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(date).toLocaleDateString("fr-FR", options);
  };

  const calculateTotalPrice = () => {
    const baseTotal = factureInfo?.invoice.totalAmount || 0;
    return baseTotal;
  };

  useEffect(() => {
    const newRemainingBalance = calculateRemainingBalance();
    setRemainingBalance(newRemainingBalance);
     // Mettre à jour le statut de la facture selon le solde restant
  if (newRemainingBalance === 0 && factureInfo?.invoice.status === "unpaid") {
    updateInvoiceStatusToPaid(); // Passer la facture au statut "paid"
  } else if (newRemainingBalance > 0 && factureInfo?.invoice.status === "paid") {
    updateInvoiceStatusToUnpaid(); // Revenir au statut "unpaid"
  }
  }, [paymentInfo]);

  const calculateRemainingBalance = () => {
    const total = calculateTotalPrice();
    const totalPayments = paymentInfo.reduce(
      (sum, payment) => sum + payment.amount,
      0
    );
    return total - totalPayments;
  };

  const handleDownloadReceipt = async (paymentId) => {
    try {
      const pdfUrl = await paymentService.exportReceiptAsPDF(paymentId);
      window.open(pdfUrl, "_blank");
    } catch (error) {
      console.error("Error downloading receipt:", error);
      setError(error);
    }
  };

  const downloadPDF = () => {
    const element = document.getElementById("billing-information");
    // Temporarily add the hidden class to the button
    const addButton = document.getElementById("add-button");
    if (addButton) {
      addButton.classList.add("hidden");
    }

    const options = {
      margin: [0.5, 0.5, 0.5, 0.5],
      filename: "facture.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    html2pdf()
      .from(element)
      .set(options)
      .save()
      .finally(() => {
        // Remove the hidden class after PDF is downloaded
        if (addButton) {
          addButton.classList.remove("hidden");
        }
      });
  };

  const handleModalClose = () => setModalOpen(false);
  const handleModalOpen = () => setModalOpen(true);
  const handleAddModalClose = () => setAddModalOpen(false);
  const handleAddModalOpen = () => setAddModalOpen(true);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const updatedInvoice = {
        invoiceType: Type_invoice, // Type de facture (mensuelle ou annuelle)
        discountPercentage: Remise, // Remise (pourcentage)
      };

      // Appel à la fonction de mise à jour du service
      const response = await InvoiceService.updateInvoice(
        factureInfo.invoice.studentId,
        invoiceId,
        updatedInvoice
      );

      // Met à jour localement les informations de la facture après la modification
      setFactureInfo((prev) => ({
        ...prev,
        invoiceType: Type_invoice,
        discount: Remise,
      }));

      // Fermer le modal après la mise à jour
      handleModalClose();

    } catch (error) {
      console.error(
        "Erreur lors de la mise à jour de la facture:",
        error.message
      );
      alert("Erreur lors de la mise à jour de la facture.");
    } finally {
      setLoading(false);
    }
  };

  const getPaymentMethodLabel = (method) => {
    switch (method) {
      case "cash":
        return "Espèces";
      case "bank_transfer":
        return "Virement bancaire";
      case "check":
        return "Chèque";
      default:
        return method; // Si la méthode n'est pas reconnue, retourne la méthode originale
    }
  };

  const handleAddSubmit = async () => {
    const paymentData = {
      studentId: factureInfo.invoice.studentId,
      amount: Mt_payé,
      method: Pay_methode,
      date: paymentDate,
    };

    try {
      setLoading(true);

      // Ajouter le paiement
      const response = await paymentService.addPayment(paymentData);

      setMt_payé("");
      setPay_methode("");
      setPaymentDate("");

      // Mettre à jour le tableau des paiements localement
      setPaymentInfo((prev) => [...prev, response]);

      // Vérifier si le solde est maintenant à 0
      const remainingBalance = calculateRemainingBalance() - response.amount;

      if (remainingBalance === 0) {
        await updateInvoiceStatusToPaid(); // Met à jour le statut de la facture si le solde est 0
      }

      handleAddModalClose();
    } catch (error) {
      console.error("Erreur lors de l'ajout du paiement:", error.message);
      alert("Erreur lors de l'ajout du paiement.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePayment = async (paymentId) => {
    try {
      // Supprimer le paiement
      await paymentService.deletePayment(paymentId);

      // Mettre à jour les informations de paiement
      setPaymentInfo((prev) =>
        prev.filter((payment) => payment._id !== paymentId)
      );
    } catch (error) {
      console.error(
        "Erreur lors de la suppression du paiement:",
        error.message
      );
      setError(error);
    }
  };

  const updateInvoiceStatusToPaid = async () => {
    if (factureInfo && factureInfo.invoice.status === "unpaid") {
      try {
        const updatedInvoice = await InvoiceService.updateInvoiceStatus(
          invoiceId,
          "paid"
        );
        setFactureInfo((prev) => ({ ...prev, status: "paid" }));
      } catch (error) {
        console.error(
          "Erreur lors de la mise à jour du statut de la facture:",
          error.message
        );
        setError(error);
      }
    }
  };

  const updateInvoiceStatusToUnpaid = async () => {
    if (factureInfo && factureInfo.invoice.status === "paid") {
      try {
        const updatedInvoice = await InvoiceService.updateInvoiceStatus(
          invoiceId,
          "unpaid"
        );
        setFactureInfo((prev) => ({ ...prev, status: "unpaid" }));
      } catch (error) {
        console.error(
          "Erreur lors de la mise à jour du statut de la facture:",
          error.message
        );
        setError(error);
      }
    }
  };

  return (
    <div className="mb-6 bg-white p-6 shadow-lg">
      <div className="mb-4 flex justify-end">
        <button
          onClick={downloadPDF}
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          Télécharger en PDF
        </button>
      </div>

      <div id="billing-information">
        <div>
          <div className="flex items-center justify-between">
            <img
              className="h-30 w-32 rounded-full"
              src={logo}
              alt="Company Logo"
            />
            <div className="mt-2">
              <h1 className="text-2xl font-bold">Facture</h1>
              <h1 className="text-lg font-bold">
                {factureInfo
                  ? formatDate(factureInfo.invoice.date)
                  : "Date non disponible"}
              </h1>
              <h1 className="text-lg font-bold">
                {factureInfo
                  ? factureInfo.invoice.status === "unpaid"
                    ? "non payé"
                    : "payé"
                  : "Statut non disponible"}
              </h1>
              <h1 className="text-lg font-bold">
                {factureInfo
                  ? factureInfo.invoice.invoiceType === "monthly"
                    ? "mensuelle"
                    : "annuelle"
                  : "Type non disponible"}
              </h1>
            </div>
          </div>

          <div className="my-2 flex flex-col justify-between md:flex-row">
            <div className="mb-4 flex flex-col md:mb-0">
              <p className="text-lg">Horizon Formation</p>
              <p className="text-lg">13 Rue de Hollande, Tunis</p>
              <p className="text-lg">horizon.formation13@gmail.com</p>
              <p className="text-lg">+216 21 968 529</p>
            </div>

            <div className="flex flex-col text-right">
              <p className="text-lg">
                {factureInfo?.student.personalInfo?.lastName}{" "}
                {factureInfo?.student.personalInfo?.firstName}
              </p>
              <p className="text-lg">
                {factureInfo?.student.personalInfo?.address?.city},{" "}
                {factureInfo?.student.personalInfo?.address?.state}{" "}
                {factureInfo?.student.personalInfo?.address?.zip}
              </p>
              <p className="text-lg">
                {factureInfo?.student.personalInfo?.email}
              </p>
              <p className="text-lg">
                {factureInfo?.student.personalInfo?.phoneNumber}
              </p>
            </div>
          </div>

          <hr className="my-6"></hr>

          <div className="my-3">
            <div className="flex items-center space-x-4">
              <strong>Nom de la Formation :</strong>
              <p>{formationInfo?.name || "Non spécifié"}</p>
            </div>
            <div className="flex items-center space-x-4">
              <strong>Niveau d'étude :</strong>
              <p>{formationInfo?.level || "Non spécifié"}</p>
            </div>
            <div className="mt-3">
              <div className="flex items-center space-x-4">
                <strong>Prix de l'inscription :</strong>
                <p>{formationInfo?.registrationFee || "Non spécifié"}</p>
              </div>
              <div className="flex items-center space-x-4">
                <strong>Frais d'étude :</strong>
                <p>{formationInfo?.tuitionFee || "Non spécifié"}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center space-x-4">
              <strong>Pourcentage de remise :</strong>
              <p>{factureInfo?.invoice.discountPercentage || 0} % </p>
            </div>
          </div>
          <hr className="my-6"></hr>
          <div className="mt-6">
            <div className="flex justify-between">
              <strong className="text-2xl">Paiements :</strong>
              <button
                id="add-button"
                onClick={handleAddModalOpen}
                className="flex items-center rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
              >
                <FaPlus className="mr-2" />
                Ajouter
              </button>
            </div>
            <div className="my-3 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Montant Payé
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Méthode de Paiement
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Reçu
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {paymentInfo.map((payment) => (
                    <tr key={payment._id}>
                      <td className="whitespace-nowrap px-6 py-4">
                        {formatDate(payment.date)}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        {payment.amount}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        {getPaymentMethodLabel(payment.method)}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <button
                          onClick={() => handleDownloadReceipt(payment._id)}
                          className="text-blue-500 hover:underline"
                        >
                          Télécharger
                        </button>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <button
                          onClick={() => handleDeletePayment(payment._id)}
                          className="text-red-500 hover:underline"
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <hr className="my-8"></hr>

            <div className="mt-4">
              <strong className="text-lg">Total à payer :</strong>{" "}
              {calculateTotalPrice()}
            </div>
            <div className="mt-2">
              <strong className="text-lg">Montant payé :</strong>{" "}
              {paymentInfo.reduce((sum, payment) => sum + payment.amount, 0)}
            </div>
            <div className="mt-2">
              <strong className="text-lg">Solde restant :</strong>{" "}
              {remainingBalance.toFixed(2)}
            </div>
          </div>

          <hr className="my-6"></hr>

          <div className="mb-4 text-center">
            <strong className="text-lg">Merci pour votre confiance!</strong>
            <p className="text-md mt-2">
              Date: {currentDate.toLocaleDateString("fr-FR")}
            </p>
          </div>
        </div>
      </div>

      {/* Bouton de modification */}
      <div className="fixed bottom-4 right-4">
        <button
          onClick={handleModalOpen}
          className="flex items-center rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          <FaEdit className="mr-2" />
          Modifier
        </button>
      </div>

      {/* Modal Modifier */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={handleModalClose}
        contentLabel="Modifier Facture"
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50"
      >
        <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-lg">
          <h2 className="mb-4 text-xl font-bold">
            Modifier Le Type De La Facture
          </h2>
          <div className="mt-4">
            <label className="block text-lg">Type de la facture</label>
            <select
              value={Type_invoice}
              onChange={(e) => setType_invoice(e.target.value)}
              className="mt-1 w-full rounded border p-2"
            >
              <option value="">Sélectionnez le type</option>
              <option value="monthly">Mensuelle</option>
              <option value="annual">Annuelle</option>
            </select>
          </div>
          <div className="mt-4">
            <label className="block text-lg">Pourcentage de remise</label>
            <input
              type="number"
              min="0"
              value={Remise}
              onChange={(e) => setRemise(e.target.value)}
              className="mt-1 w-full rounded border p-2"
            />
          </div>
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={!Type_invoice || !Remise || isNaN(Remise) || loading}
              className="mr-2 rounded bg-blue-500 px-4 py-2 text-white"
            >
              {loading ? "Enregistrement..." : "Enregistrer"}
            </button>

            <button
              onClick={handleModalClose}
              className="rounded bg-gray-500 px-4 py-2 text-white"
            >
              Annuler
            </button>
          </div>
        </div>
      </Modal>

      {/* Modal Ajouter */}
      <Modal
        isOpen={isAddModalOpen}
        onRequestClose={handleAddModalClose}
        contentLabel="Ajouter Paiement"
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50"
      >
        <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-lg">
          <h2 className="mb-4 text-xl font-bold">Ajouter Paiement</h2>

          <div className="mt-4">
            <label className="block text-lg">Montant à payer</label>
            <input
              type="number"
              step="0.01"
              value={Mt_payé}
              onChange={(e) => {
                const value = e.target.value;
                setMt_payé(value);
              }}
              className="mt-1 w-full rounded border p-2"
            />
          </div>

          <div className="mt-4">
            <label className="block text-lg">Méthode de paiement</label>
            <select
              value={Pay_methode}
              onChange={(e) => setPay_methode(e.target.value)}
              className="mt-1 w-full rounded border p-2"
            >
              <option value="">Sélectionnez une méthode</option>
              <option value="check">Chèque</option>
              <option value="cash">Espèces</option>
              <option value="bank_transfer">Virement bancaire</option>
            </select>
          </div>

          <div className="mt-4">
            <label className="block text-lg">Date du paiement</label>
            <input
              type="date"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
              className="mt-1 w-full rounded border p-2"
            />
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleAddSubmit}
              className={`mr-2 rounded px-4 py-2 text-white ${
                Mt_payé && Pay_methode && paymentDate
                  ? "bg-blue-500"
                  : "cursor-not-allowed bg-blue-300"
              }`}
              disabled={!Mt_payé || !Pay_methode || !paymentDate || loading}
            >
              {loading ? "Ajout..." : "Ajouter"}
            </button>
            <button
              onClick={handleAddModalClose}
              className="rounded bg-gray-500 px-4 py-2 text-white"
            >
              Annuler
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ViewInvoice;