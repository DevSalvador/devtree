import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  UploadCloud,
  Plus,
  X,
  Trash2,
  Edit3,
  Eye,
  Download,
} from "lucide-react";

import proveedorImgDefault from "../assets/proveedor_default.jpg";
import profileDefault from "../assets/profile_default.png";
import checklistImg from "../assets/checklist.jpg";

function Sidebar() {
  return (
    <aside className="hidden md:block md:col-span-3 lg:col-span-2 pt-[60px] pl-[22px] pr-[15px] bg-[#FFFDEA] shadow-lg min-h-screen">
      <ul className="flex flex-col gap-[24px]">
        <li>
          <Link to="/proveedor/perfil" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
            <i className="fa-regular fa-user text-[#2050E4] text-[20px]"></i>
            Mi Perfil
          </Link>
        </li>
        <li>
          <a href="#" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
            <i className="fa-solid fa-chart-line text-[#2050E4] text-[20px]"></i>
            Servicios Históricos
          </a>
        </li>
        <li>
          <a href="#" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
            <i className="fa-regular fa-bell text-[#2050E4] text-[20px]"></i>
            Notificaciones
          </a>
        </li>
        <li>
          <a href="#" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
            <i className="fa-regular fa-message text-[#2050E4] text-[20px]"></i>
            Mensajes
          </a>
        </li>
        <li>
          <a href="#" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
            <i className="fa-regular fa-envelope text-[#2050E4] text-[20px]"></i>
            Correo
          </a>
        </li>

        <li className="mt-6">
          <button className="flex justify-center px-[10px] py-[12px] rounded-[10px] bg-[#2050E4] hover:bg-[#143FC2] w-full">
            <a href="#" className="text-white flex items-center gap-[10px] font-semibold text-[14px]">
              <i className="fa-solid fa-power-off text-white text-[16px]"></i>
              Cerrar Sesión
            </a>
          </button>
        </li>
      </ul>
    </aside>
  );
}

function Modal({ open, title, children, onClose }) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-t-xl md:rounded-xl w-full max-w-2xl p-6 m-4 md:m-0 z-10 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

export default function MiPerfilProveedor() {
  const [fotoFile, setFotoFile] = useState(null);
  const [fotoPreview, setFotoPreview] = useState(null);

  const [razonSocial, setRazonSocial] = useState("");
  const [ruc, setRuc] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");

  const [loadingPerfil, setLoadingPerfil] = useState(true);
  const [errorPerfil, setErrorPerfil] = useState("");


  const [titular, setTitular] = useState("");
  const [bio, setBio] = useState("");

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // categorias y distritos (mock)
  const categoriasList = [
    "Carpintería",
    "Gasfitería",
    "Albañilería",
    "Reparaciones eléctricas",
    "Reparación electrodomésticos",
    "Limpieza",
    "Pintura exterior",
    "Pintura interior",
    "Trabajos con melamina",
  ];
  const distritosList = [
    "Ate", "La Molina", "Surco", "San Borja", "El Agustino", "La Victoria", "Miraflores", "San Miguel", "SJL"
  ];

  const [categoriasSeleccionadas, setCategoriasSeleccionadas] = useState([]);
  const [distritosSeleccionados, setDistritosSeleccionados] = useState([]);

  const [educacion, setEducacion] = useState([]);
  const [experiencias, setExperiencias] = useState([]);
  const [proyectos, setProyectos] = useState([]);


  // modal state
  const [openModalEdu, setOpenModalEdu] = useState(false);
  const [openModalExp, setOpenModalExp] = useState(false);
  const [openModalProy, setOpenModalProy] = useState(false);

  const [editingItem, setEditingItem] = useState(null);

  const [sitioWeb, setSitioWeb] = useState("");

useEffect(() => {
  const cargarPerfil = async () => {
    try {
      const stored = localStorage.getItem("usuario");
      if (!stored) {
        setErrorPerfil("No se encontró sesión de usuario.");
        setLoadingPerfil(false);
        return;
      }

      const usuarioLocal = JSON.parse(stored);
      if (!usuarioLocal || !usuarioLocal._id) {
        setErrorPerfil("Usuario inválido en localStorage.");
        setLoadingPerfil(false);
        return;
      }

      if (usuarioLocal.tipo !== "proveedor") {
        setErrorPerfil("Esta sección es solo para proveedores.");
        setLoadingPerfil(false);
        return;
      }

      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
      const res = await fetch(
        `${apiBaseUrl}/api/usuarios/perfil/${usuarioLocal._id}`
      );
      const data = await res.json();

      if (!res.ok) {
        setErrorPerfil(data.mensaje || "Error al cargar perfil.");
        setLoadingPerfil(false);
        return;
      }

      const proveedor = data.proveedor || {};
      // Especialidad → marcar checkboxes usando los labels de categoriasList
      const especialidadesBD = proveedor.especialidad || [];
      setCategoriasSeleccionadas(
        especialidadesBD.map((esp) => {
          const match = categoriasList.find(
            (cat) => cat.toLowerCase() === esp.toLowerCase()
          );
          return match || esp;
        })
      );

      // Área de trabajo → marcar checkboxes usando los labels de distritosList
      const areasBD = proveedor.areaTrabajo || [];
      setDistritosSeleccionados(
        areasBD.map((area) => {
          const match = distritosList.find(
            (d) => d.toLowerCase() === area.toLowerCase()
          );
          return match || area;
        })
      );

      setEducacion(proveedor.educacion || []);
      setExperiencias(proveedor.experiencia || []);
      setProyectos(proveedor.proyectos || []);

      setSitioWeb(proveedor.sitioWeb || "");


      setRazonSocial(proveedor.razSocial || "");
      setRuc(data.nroDoc || "");
      setEmail(data.correo || "");
      setTelefono(proveedor.telefono || "");
      setBio(proveedor.bio || "");
      setTitular(proveedor.titular || "");
      if (proveedor.fechaNacimiento) {
        setFechaNacimiento(proveedor.fechaNacimiento.substring(0, 10));
      }

      if (data.fotoPerfil) {
        setFotoPreview(data.fotoPerfil);
      }

      // Si más adelante mapeas categorías/zona, aquí también se rellenan

      setLoadingPerfil(false);
    } catch (err) {
      console.error(err);
      setErrorPerfil("Error al cargar el perfil.");
      setLoadingPerfil(false);
    }
  };

  cargarPerfil();
  }, []);

  function handleFileChange(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFotoFile(f);
    setFotoPreview(URL.createObjectURL(f));
  }

  function toggleCategoria(cat) {
    setCategoriasSeleccionadas((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }
  function toggleDistrito(d) {
    setDistritosSeleccionados((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );
  }

  // repetibles CRUD simple
  function addEducacion(item) {
    setEducacion((s) => [...s, { ...item, id: Date.now() }]);
  }
  function updateEducacion(updated) {
    setEducacion((s) => s.map((it) => (it.id === updated.id ? updated : it)));
  }
  function deleteEducacion(id) {
    setEducacion((s) => s.filter((it) => it.id !== id));
  }

  function addExperiencia(item) {
    setExperiencias((s) => [...s, { ...item, id: Date.now() }]);
  }
  function updateExperiencia(updated) {
    setExperiencias((s) => s.map((it) => (it.id === updated.id ? updated : it)));
  }
  function deleteExperiencia(id) {
    setExperiencias((s) => s.filter((it) => it.id !== id));
  }

  function addProyecto(item) {
    setProyectos((s) => [...s, { ...item, id: Date.now() }]);
  }
  function updateProyecto(updated) {
    setProyectos((s) => s.map((it) => (it.id === updated.id ? updated : it)));
  }
  function deleteProyecto(id) {
    setProyectos((s) => s.filter((it) => it.id !== id));
  }

  function openNewEducation() {
    setEditingItem(null);
    setOpenModalEdu(true);
  }
  function openNewExp() {
    setEditingItem(null);
    setOpenModalExp(true);
  }
  function openNewProy() {
    setEditingItem(null);
    setOpenModalProy(true);
  }

async function performSave() {
  try {
    const stored = localStorage.getItem("usuario");
    if (!stored) {
      alert("No se encontró sesión de usuario.");
      setShowConfirmModal(false);
      return;
    }

    const usuarioLocal = JSON.parse(stored);
    if (!usuarioLocal || !usuarioLocal._id) {
      alert("Usuario inválido.");
      setShowConfirmModal(false);
      return;
    }

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const body = {
      correo: email,
      proveedor: {
        razSocial: razonSocial,
        telefono,
        bio,
        titular,
        sitioWeb,
        fechaNacimiento: fechaNacimiento || null,
        especialidad: categoriasSeleccionadas.map(c => c.toLowerCase()),
        areaTrabajo: distritosSeleccionados.map(d => d.toLowerCase()),
        educacion,
        experiencia: experiencias,
        proyectos,
        
      },
    };

    const res = await fetch(
      `${apiBaseUrl}/api/usuarios/perfil/${usuarioLocal._id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      console.error("Error al guardar perfil:", data);
      alert(data.mensaje || "Error al guardar el perfil");
      setShowConfirmModal(false);
      return;
    }

    // Si el back te devuelve el usuario actualizado, lo guardas
    if (data.usuarioActualizado || data.usuario) {
      const userUpdated = data.usuarioActualizado || data.usuario;
      localStorage.setItem("usuario", JSON.stringify(userUpdated));
    }

    setShowConfirmModal(false);
    setShowSuccessModal(true);
  } catch (err) {
    console.error(err);
    alert("Error al guardar el perfil.");
    setShowConfirmModal(false);
  }
}


  function handleSaveClick(e) {
    e?.preventDefault();
    setShowConfirmModal(true);
  }

  const [tempItem, setTempItem] = useState({});

  useEffect(() => {
    if (!openModalEdu && !openModalExp && !openModalProy) {
      setEditingItem(null);
      setTempItem({});
    }
  }, [openModalEdu, openModalExp, openModalProy]);

  return (
    <main className="grid grid-cols-12 gap-[25px]">
      <Sidebar />

      <section className="col-span-12 md:col-start-4 md:col-span-9 lg:col-start-3 lg:col-span-10 pt-[20px] pb-[40px] pl-[15px] pr-[15px] flex flex-col gap-[20px] md:pt-[30px] md:pb-[30px] md:pr-[38px]">
        <h2 className="text-[16px] md:text-[20px] font-bold text-[#2050E4]">Mi Perfil</h2>

        <form onSubmit={handleSaveClick} className="bg-white border rounded-lg p-6 space-y-6">
          {/* Mis datos personales */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div className="col-span-1">
              <label className="text-sm font-medium mb-2 block">Mi foto de perfil</label>

              <div className="border rounded-md p-4 flex flex-col items-center gap-3">
                <img
                  src={fotoPreview || proveedorImgDefault}
                  alt="preview"
                  className="w-36 h-36 rounded-full object-cover shadow"
                />
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-2 rounded-md border hover:bg-gray-50">
                    <UploadCloud size={16} /> Subir foto
                    <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  </label>
                  {fotoPreview && (
                    <button
                      type="button"
                      onClick={() => {
                        setFotoPreview(null);
                        setFotoFile(null);
                      }}
                      className="text-sm text-red-500"
                    >
                      Quitar
                    </button>
                  )}
                </div>
                <p className="text-xs text-gray-500">Subir una foto (jpg, png, máx 2mb)</p>
              </div>
            </div>

            <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm block mb-1">Razón Social</label>
                <input
                  className="w-full border rounded px-3 py-2"
                  value={razonSocial}
                  disabled
                  onChange={(e) => setRazonSocial(e.target.value)}
                />
              </div>
          <div>
            <label className="text-sm block mb-1">Fecha de nacimiento</label>
            <input
              type="date"
              className="w-full border rounded px-3 py-2"
              value={fechaNacimiento}
              onChange={(e) => setFechaNacimiento(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm block mb-1">RUC</label>
            <input className="w-full border rounded px-3 py-2" value={ruc} onChange={(e) => setRuc(e.target.value)} disabled/>
          </div>

          <div>
            <label className="text-sm block mb-1">Teléfono</label>
            <input className="w-full border rounded px-3 py-2" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm block mb-1">Email</label>
            <input className="w-full border rounded px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} disabled />
          </div>

            </div>
          </div>

          {/* Informacion profesional */}
          <div>
            <h3 className="font-semibold mb-3">Información profesional</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm block mb-1">Información básica (Titular)</label>
                <input className="w-full border rounded px-3 py-2" value={titular} onChange={(e) => setTitular(e.target.value)} />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm block mb-1">Mi biografía / resumen profesional</label>
                <textarea rows={4} className="w-full border rounded px-3 py-2" value={bio} onChange={(e) => setBio(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Categorías y zonas de acción */}
          <div>
            <h3 className="font-semibold mb-3">Categorías y zonas de acción</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Categorías */}
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-sm text-gray-600 mb-2">Seleccionar 1 o más categoría</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {categoriasList.map((cat) => (
                    <label key={cat} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={categoriasSeleccionadas.includes(cat)}
                        onChange={() => toggleCategoria(cat)}
                        className="w-4 h-4"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Distritos */}
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-sm text-gray-600 mb-2">Seleccionar los Distritos de su zona de acción</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {distritosList.map((d) => (
                    <label key={d} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={distritosSeleccionados.includes(d)}
                        onChange={() => toggleDistrito(d)}
                        className="w-4 h-4"
                      />
                      <span>{d}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Educación */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Educación técnica o superior</h3>
              <button type="button" onClick={openNewEducation} className="flex items-center gap-2 text-blue-600">
                <Plus size={14} /> Agregar
              </button>
            </div>

            <div className="space-y-2">
              {educacion.map((ed) => (
                <div key={ed.id} className="flex items-center justify-between bg-white border rounded p-3">
                  <div>
                    <div className="text-sm font-medium">{ed.centro}</div>
                    <div className="text-xs text-gray-500">{ed.desde} - {ed.hasta}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => { setEditingItem(ed); setTempItem(ed); setOpenModalEdu(true); }} className="p-2 rounded hover:bg-gray-50">
                      <Edit3 size={16} />
                    </button>
                    <button type="button" onClick={() => deleteEducacion(ed.id)} className="p-2 rounded hover:bg-gray-50 text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experiencia laboral */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Experiencia laboral</h3>
              <button type="button" onClick={openNewExp} className="flex items-center gap-2 text-blue-600">
                <Plus size={14} /> Agregar
              </button>
            </div>

            <div className="space-y-2">
              {experiencias.map((ex) => (
                <div key={ex.id} className="flex items-center justify-between bg-white border rounded p-3">
                  <div>
                    <div className="text-sm font-medium">{ex.titulo}</div>
                    <div className="text-xs text-gray-500">{ex.desde} - {ex.hasta}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => { setEditingItem(ex); setTempItem(ex); setOpenModalExp(true); }} className="p-2 rounded hover:bg-gray-50">
                      <Edit3 size={16} />
                    </button>
                    <button type="button" onClick={() => deleteExperiencia(ex.id)} className="p-2 rounded hover:bg-gray-50 text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Proyectos */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Proyectos en los que trabajé</h3>
              <button type="button" onClick={openNewProy} className="flex items-center gap-2 text-blue-600">
                <Plus size={14} /> Agregar
              </button>
            </div>

            <div className="space-y-2">
              {proyectos.map((p) => (
                <div key={p.id} className="flex items-center justify-between bg-white border rounded p-3">
                  <div>
                    <div className="text-sm font-medium">{p.titulo}</div>
                    <div className="text-xs text-gray-500">{p.rol} • {p.empresa}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => { setEditingItem(p); setTempItem(p); setOpenModalProy(true); }} className="p-2 rounded hover:bg-gray-50">
                      <Edit3 size={16} />
                    </button>
                    <button type="button" onClick={() => deleteProyecto(p.id)} className="p-2 rounded hover:bg-gray-50 text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sitio web */}
          <div>
            <label className="text-sm block mb-1">Sitio web</label>
            <input className="w-full border rounded px-3 py-2" value={sitioWeb} onChange={(e) => setSitioWeb(e.target.value)} />
          </div>

          <div className="border-t pt-4 flex items-center justify-between gap-4">
            <div className="flex gap-3">
              <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2">
                <Eye size={16} /> Vista previa de perfil
              </button>
              <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2">
                <Download size={16} /> Vista previa de card
              </button>
            </div>

            <div>
              <button
                  type="submit"
                  className="px-6 py-2 bg-[#2050E4] text-white rounded-lg font-semibold hover:bg-[#143FC2]"
              >
                  Guardar cambios
              </button>
            </div>
          </div>
        </form>

        {/* Modals: Educación */}
        <Modal
          open={openModalEdu}
          title={editingItem ? "Editar educación" : "Agregar educación"}
          onClose={() => { setOpenModalEdu(false); setTempItem({}); }}
        >
          <div className="space-y-3">
            <label className="text-sm">Institución</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.centro || ""} onChange={(e) => setTempItem({ ...tempItem, centro: e.target.value })} />

            <label className="text-sm">Desde</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.desde || ""} onChange={(e) => setTempItem({ ...tempItem, desde: e.target.value })} />

            <label className="text-sm">Hasta</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.hasta || ""} onChange={(e) => setTempItem({ ...tempItem, hasta: e.target.value })} />

            <div className="flex justify-end gap-2 mt-4">
              <button className="px-4 py-2 rounded border" onClick={() => { setOpenModalEdu(false); setTempItem({}); }}>Cancelar</button>
              <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={() => {
                if (editingItem) updateEducacion({ ...editingItem, ...tempItem });
                else addEducacion(tempItem);
                setOpenModalEdu(false);
                setTempItem({});
              }}>Guardar</button>
            </div>
          </div>
        </Modal>

        {/* Modal Experiencia */}
        <Modal
          open={openModalExp}
          title={editingItem ? "Editar experiencia" : "Agregar experiencia"}
          onClose={() => { setOpenModalExp(false); setTempItem({}); }}
        >
          <div className="space-y-3">
            <label className="text-sm">Título / Puesto</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.titulo || ""} onChange={(e) => setTempItem({ ...tempItem, titulo: e.target.value })} />

            <label className="text-sm">Desde</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.desde || ""} onChange={(e) => setTempItem({ ...tempItem, desde: e.target.value })} />

            <label className="text-sm">Hasta</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.hasta || ""} onChange={(e) => setTempItem({ ...tempItem, hasta: e.target.value })} />

            <label className="text-sm">Descripción</label>
            <textarea rows={4} className="w-full border rounded px-3 py-2" value={tempItem.descripcion || ""} onChange={(e) => setTempItem({ ...tempItem, descripcion: e.target.value })} />

            <div className="flex justify-end gap-2 mt-4">
              <button className="px-4 py-2 rounded border" onClick={() => { setOpenModalExp(false); setTempItem({}); }}>Cancelar</button>
              <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={() => {
                if (editingItem) updateExperiencia({ ...editingItem, ...tempItem });
                else addExperiencia(tempItem);
                setOpenModalExp(false);
                setTempItem({});
              }}>Guardar</button>
            </div>
          </div>
        </Modal>

        {/* Modal Proyecto */}
        <Modal
          open={openModalProy}
          title={editingItem ? "Editar proyecto" : "Agregar proyecto"}
          onClose={() => { setOpenModalProy(false); setTempItem({}); }}
        >
          <div className="space-y-3">
            <label className="text-sm">Título</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.titulo || ""} onChange={(e) => setTempItem({ ...tempItem, titulo: e.target.value })} />

            <label className="text-sm">Rol</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.rol || ""} onChange={(e) => setTempItem({ ...tempItem, rol: e.target.value })} />

            <label className="text-sm">Empresa</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.empresa || ""} onChange={(e) => setTempItem({ ...tempItem, empresa: e.target.value })} />

            <label className="text-sm">Desde</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.desde || ""} onChange={(e) => setTempItem({ ...tempItem, desde: e.target.value })} />

            <label className="text-sm">Hasta</label>
            <input className="w-full border rounded px-3 py-2" value={tempItem.hasta || ""} onChange={(e) => setTempItem({ ...tempItem, hasta: e.target.value })} />

            <label className="text-sm">Descripción</label>
            <textarea rows={4} className="w-full border rounded px-3 py-2" value={tempItem.descripcion || ""} onChange={(e) => setTempItem({ ...tempItem, descripcion: e.target.value })} />

            <div className="flex justify-end gap-2 mt-4">
              <button className="px-4 py-2 rounded border" onClick={() => { setOpenModalProy(false); setTempItem({}); }}>Cancelar</button>
              <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={() => {
                if (editingItem) updateProyecto({ ...editingItem, ...tempItem });
                else addProyecto(tempItem);
                setOpenModalProy(false);
                setTempItem({});
              }}>Guardar</button>
            </div>
          </div>
        </Modal>

        {/* === CONFIRMACION DE GUARDAR === */}
        <Modal
          open={showConfirmModal}
          title="Guardar perfil"
          onClose={() => setShowConfirmModal(false)}
        >
          <hr></hr>
          <div className="flex flex-col items-center gap-4">
            <img src={profileDefault} className="w-28 h-28 object-contain" alt="confirm" />
            <p className="text-center font-medium">¿Estás seguro de guardar las modificaciones?</p>

            <div className="flex w-full gap-3 mt-2">
              <button
                onClick={performSave}
                className="w-1/2 bg-[#2050E4] text-white py-2 rounded-lg"
              >
                Guardar
              </button>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="w-1/2 border border-[#2050E4] text-[#2050E4] py-2 rounded-lg"
              >
                Volver a editar
              </button>
            </div>
          </div>
        </Modal>

        {/* === SUCCESS === */}
        <Modal
          open={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
        >
          <div className="flex flex-col items-center gap-4">
            <img src={checklistImg} className="w-28 h-28 object-contain" alt="success" />
            <p className="text-center font-medium">¡Se ha guardado la información sobre su perfil con éxito!</p>
          </div>
        </Modal>

      </section>
    </main>
  );
}
