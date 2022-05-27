import { v4 as uuidv4 } from 'uuid';

export const toMoney = (val = 0, currency = '₱', space = true) => {
  if (!val) {
    return '0.00';
  }

  return `${currency}${space ? ' ' : ''}${Number(val)
    .toFixed(2)
    .replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
};

export const non = () => {};
export const nan = [];

export const snycTimeout = (i = 1000) =>
  new Promise(r => {
    setTimeout(() => {
      r();
    }, i);
  });

export const objectValuesToArray = (obj, d = []) => {
  try {
    if (!obj) return d;
    const r = Object.keys(obj).map(k => obj[k]);

    // this will ensure if something happen to r will return d
    return r;
  } catch (e) {
    return d;
  }
};

export const getBase64 = file =>
  new Promise(resolve => {
    const fileReader = new FileReader();
    fileReader.readAsDataURL(file);
    fileReader.onload = () => {
      resolve(fileReader.result);
    };
  });

export const createImage = url =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', error => reject(error));
    image.setAttribute('crossOrigin', 'anonymous'); // needed to avoid cross-origin issues on CodeSandbox
    image.src = url;
  });

export const getBlob = canvas =>
  new Promise(resolve => {
    canvas.toBlob(
      blob => {
        const canvasBlob = blob;
        canvasBlob.name = uuidv4();
        resolve(canvasBlob);
      },
      'image/jpeg',
      1,
    );
  });

export const openInNewTab = url => {
  const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
  if (newWindow) newWindow.opener = null;
};

export const getCroppedImg = async (
  imageSrc,
  pixelCrop,
  onUpload,
  onUploadBlob,
) => {
  const image = await createImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  const maxSize = Math.max(image.width, image.height);
  const safeArea = 2 * ((maxSize / 2) * Math.sqrt(2));

  canvas.width = safeArea;
  canvas.height = safeArea;

  // translate canvas context to a central location on image to allow rotating around the center.
  ctx.translate(safeArea / 2, safeArea / 2);
  ctx.translate(-safeArea / 2, -safeArea / 2);

  // draw rotated image and store data.
  ctx.drawImage(
    image,
    safeArea / 2 - image.width * 0.5,
    safeArea / 2 - image.height * 0.5,
  );

  const data = ctx.getImageData(0, 0, safeArea, safeArea);

  // set canvas width to final desired crop size - this will clear existing context
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  // paste generated rotate image with correct offsets for x,y crop values.
  ctx.putImageData(
    data,
    Math.round(0 - safeArea / 2 + image.width * 0.5 - pixelCrop.x),
    Math.round(0 - safeArea / 2 + image.height * 0.5 - pixelCrop.y),
  );

  // As Base64 string
  const base64Image = canvas.toDataURL('image/jpeg');
  onUpload(base64Image);

  // // As Blob
  const imageBlob = await getBlob(canvas);
  onUploadBlob(imageBlob);
};

export const deleteUndefinedKeys = obj => {
  const sanitizedData = { ...obj };
  Object.keys(sanitizedData).forEach(key => {
    if (!sanitizedData[key]) delete sanitizedData[key];
  });
  return sanitizedData;
};

export const responseMapper = (data = {}) => {
  const response = {
    id: data.id,
    name: data.name,
    portal: data.portal,
    collection: data.collection,
    chapter: data.chapter,
    category: data.category,
    subCategory: data.sub_category,
    rating: data.rating,
    accessRight: data.access_right,
    description: data.description,
    nameColor: data.name_color,
    background: data.background_image,
    contentSource: data.content_source,
    advertisement1: data.advertisement_1,
    advertisement2: data.advertisement_2,
    trailerSource: data.trailer_source,
    logo: data.avatar,
    collectionId: data.collection_id,
    collectionName: data.collection_name,
    trailerType: data.trailer_type,
    status: data.status,
    portalId: data.portal_id,
    categoryId: data.category_id,
    trailerPreview: data.trailer_preview,
    portalAvailability: data.portal_availability,
    subscriptionPricing: data.subscription_pricing,
  };
  return deleteUndefinedKeys(response);
};

export const formMapper = (field = {}) => {
  const fields = {
    ...field,
    portal_id: field.portalId,
    category_id: field.categoryId,
    sub_category_id: field.subCategoryId,
    rating_id: field.ratingId,
  };

  return deleteUndefinedKeys(fields);
};

export const switchFieldValues = ({
  fieldName,
  params,
  fieldType = '',
  suffix = '2',
}) => {
  const [file] = params[`${fieldName}${suffix}`];
  const url = params[fieldName];
  const field = file || url;
  const type = file ? 'file' : 'url';

  return {
    [fieldName]: field,
    [fieldType || `${fieldName}_type`]: type,
  };
};
